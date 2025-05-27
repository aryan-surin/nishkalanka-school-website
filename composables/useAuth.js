import { ref, onMounted, getCurrentInstance, onScopeDispose } from 'vue'
import { useSupabase } from './useSupabase'
import { useEmailStore } from './useEmailStore'

export function useAuth() {
  const user = ref(null)
  const loading = ref(true) // True by default, set to false after initial check
  const error = ref(null)
  // const isInitialized = ref(false) // Can be removed if loading covers this

  const DEBUG_AUTH = process.env.NODE_ENV !== 'production' || true;
  const logDebug = (...args) => {
    if (DEBUG_AUTH) {
      console.log('[AUTH_DEBUG]', ...args);
    }
  };
  
  const { getSupabaseClient, supabase: directSupabaseAccess } = useSupabase() // Use new async getter
  const { clearEmail } = useEmailStore()

  // Create a more resilient session getter with retries
  const getUserSession = async (retryCount = 2, delay = 300) => {
    const supabase = await getSupabaseClient();
    if (!supabase) {
      logDebug('getUserSession: Supabase client not available.');
      return null;
    }
    let attempts = 0;
    while (attempts < retryCount) {
      try {
        const { data, error: sessionError } = await supabase.auth.getSession();
        if (sessionError) {
          logDebug('Session retrieval error:', sessionError.message);
          throw sessionError;
        }
        logDebug('getUserSession: session data:', data.session ? data.session.user?.email : 'No session');
        return data.session;
      } catch (err) {
        attempts++;
        if (attempts >= retryCount) {
          logDebug('Failed to get session after multiple attempts:', err);
          return null;
        }
        logDebug(`Retrying session retrieval (${attempts}/${retryCount})...`);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
    return null;
  };

  const updateUserState = (sessionUser) => {
    if (sessionUser) {
      user.value = sessionUser;
      logDebug('👤 User state updated:', sessionUser.email);
    } else {
      user.value = null;
      logDebug('👤 User state cleared (null).');
    }
    loading.value = false;
  };

  // Enhanced session persistence function
  const ensureSessionPersistence = async () => {
    logDebug('ensureSessionPersistence: Attempting to get current session.');
    loading.value = true;
    try {
      const session = await getUserSession();
      
      if (session) {
        updateUserState(session.user);
        logDebug('👤 ensureSessionPersistence: User state synchronized from Supabase session.', session.user.email);
        return true;
      } else {
        logDebug('⚠️ ensureSessionPersistence: No valid session from Supabase. Checking localStorage.');
        // Try explicit localStorage recovery only if Supabase fails and if it makes sense for the app
        // For OAuth flows, Supabase handles session detection from URL, so direct localStorage might be less critical
        // than ensuring the onAuthStateChange listener is robust.
        const storedAuthToken = localStorage.getItem('supabase.auth.token');
        if (storedAuthToken) {
          logDebug('Found supabase.auth.token in localStorage. Supabase should handle this via onAuthStateChange or getSession.');
        }
        updateUserState(null); // Ensure user is null if no session
        return false;
      }
    } catch (err) {
      console.error('❌ Critical error during session persistence:', err);
      updateUserState(null);
      return false;
    } finally {
      loading.value = false;
    }
  };
  
  const loginWithGoogle = async () => {
    const supabase = await getSupabaseClient();
    if (!supabase) {
      error.value = 'Authentication service not available. Please try again later.';
      logDebug('LoginWithGoogle: Supabase client not available.');
      return;
    }
    try {
      loading.value = true;
      error.value = null;
      
      const redirectPath = window.location.pathname;
      localStorage.setItem('authRedirectPath', redirectPath);
      logDebug('Starting Google auth flow, saved redirect path:', redirectPath);
      
      const redirectUrl = `${window.location.origin}/auth/callback`;
      
      const { data, error: authError } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl,
          scopes: 'email profile',
          queryParams: {
            prompt: 'select_account',
            access_type: 'offline' 
          }
        }
      });
      
      if (authError) throw authError;
      // Redirect will happen, no need to set user here
      return data;
    } catch (err) {
      console.error('Error signing in with Google:', err);
      error.value = err.message || 'Failed to sign in with Google';
      loading.value = false; // Ensure loading is false on error
      // throw err; // Re-throwing can be handled by the caller if needed
    }
  };
  
  const logout = async () => {
    const supabase = await getSupabaseClient();
    if (!supabase) {
      logDebug('Logout: Supabase client not available.');
      return;
    }
    try {
      loading.value = true;
      const { error: signOutError } = await supabase.auth.signOut({
        scope: 'global'
      });
      
      if (signOutError) throw signOutError;
      clearEmail();
      // User state will be updated by onAuthStateChange
      logDebug('User signed out successfully via Supabase. Waiting for onAuthStateChange.');
    } catch (err) {
      console.error('Error signing out:', err);
      error.value = 'Failed to sign out';
    } finally {
      // loading.value = false; // onAuthStateChange will set loading to false after updating user
    }
  };

  const logCurrentUser = () => {
    if (user.value) {
      logDebug('==== CURRENT AUTHENTICATED USER DETAILS ====');
      logDebug('🔹 User ID:', user.value.id);
      logDebug('📧 Email:', user.value.email);
      logDebug('🔐 Auth Provider:', user.value.app_metadata?.provider || 'unknown');
      logDebug('👤 Name:', user.value.user_metadata?.full_name || 'unknown');
      logDebug('🕒 Last Sign In:', user.value.last_sign_in_at ? new Date(user.value.last_sign_in_at).toLocaleString() : 'unknown');
      logDebug('=============================================');
      return user.value.email;
    } else {
      logDebug('❌ No user is currently authenticated');
      return null;
    }
  };

  onMounted(async () => {
    logDebug('useAuth onMounted: Setting up auth listener. Host:', window.location.hostname);
    loading.value = true; // Explicitly set loading true at the start of onMounted

    const supabase = await getSupabaseClient();
    if (!supabase) {
      logDebug('useAuth onMounted: Supabase client not available for onAuthStateChange.');
      loading.value = false;
      error.value = "Authentication service failed to initialize.";
      return;
    }

    // Initial check. This might be redundant if onAuthStateChange fires quickly with INITIAL_SESSION
    // but can be useful as a fallback or for quicker UI updates if session exists.
    await ensureSessionPersistence(); 

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        logDebug(`📣 Auth state changed: ${event}`, session ? `Session for ${session.user.email}` : 'No session');
        loading.value = true; // Set loading true while processing auth state change
        
        if (event === 'INITIAL_SESSION') {
          if (session) {
            updateUserState(session.user);
          } else {
            updateUserState(null);
          }
        } else if (event === 'SIGNED_IN') {
          if (session) {
            updateUserState(session.user);
            // Check for redirect path
            const redirectPath = localStorage.getItem('authRedirectPath');
            if (redirectPath) {
              localStorage.removeItem('authRedirectPath');
              // useRouter().push(redirectPath); // Consider if navigation is needed here or handled by callback page
            }
          } else {
            // This case should ideally not happen for SIGNED_IN
            logDebug('Auth event SIGNED_IN but no session, attempting to re-verify.');
            await ensureSessionPersistence();
          }
        } else if (event === 'SIGNED_OUT') {
          updateUserState(null);
          clearEmail(); // Ensure email store is cleared
        } else if (event === 'TOKEN_REFRESHED') {
          if (session) {
            updateUserState(session.user); 
          } else {
            // If token refresh fails and results in no session
            logDebug('TOKEN_REFRESHED resulted in no session. Logging out user state.');
            updateUserState(null);
          }
        } else if (event === 'USER_UPDATED') {
          if (session) {
            updateUserState(session.user);
          }
        }
        // Always set loading to false after processing an auth event
        loading.value = false;
      }
    );
    
    // Cleanup subscription on unmount
    // Nuxt 3 composables are auto-cleaned up when the component unmounts if onScopeDispose is used internally by onMounted.
    // Explicit cleanup is good practice if there's any doubt.
    if (getCurrentInstance()) {
      onScopeDispose(() => {
        logDebug('Disposing useAuth, unsubscribing from onAuthStateChange.');
        if (subscription) {
          subscription.unsubscribe();
        }
      });
    }

    // Fallback: if after a short delay, loading is still true and no user, force a final check.
    // This handles edge cases where INITIAL_SESSION might not fire or is missed.
    setTimeout(async () => {
      if (loading.value && !user.value) {
        logDebug('Fallback: Auth still loading and no user, forcing ensureSessionPersistence.');
        await ensureSessionPersistence();
      }
    }, 1500); // Increased delay to allow onAuthStateChange to fire

  });
  
  return {
    user,
    loading,
    error,
    loginWithGoogle,
    logout,
    // checkUser, // Can be removed if ensureSessionPersistence and onAuthStateChange cover needs
    // checkForDraft, // This seems more related to application logic than core auth
    logCurrentUser,
    ensureSessionPersistence
  };
}
