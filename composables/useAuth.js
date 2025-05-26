import { ref, onMounted } from 'vue'
import { useSupabase } from './useSupabase'
import { useEmailStore } from './useEmailStore'

export function useAuth() {
  const user = ref(null)
  const loading = ref(true)
  const error = ref(null)
  const isInitialized = ref(false)

  // --- BEGIN ADDED CODE ---
  const DEBUG_AUTH = process.env.NODE_ENV !== 'production' || true; // Keep true for initial production debugging
  const logDebug = (...args) => {
    if (DEBUG_AUTH) {
      console.log('[AUTH_DEBUG]', ...args);
    }
  };
  // --- END ADDED CODE ---
  
  // Get Supabase client from existing composable
  const { supabase } = useSupabase()
  const { clearEmail } = useEmailStore()
  
  // Check if user is already logged in
  const checkUser = async () => {
    try {
      loading.value = true
      const { data, error: sessionError } = await supabase.auth.getSession()
      
      if (sessionError) throw sessionError
      
      if (data.session) {
        // Get user data
        const { data: userData, error: userError } = await supabase.auth.getUser()
        if (userError) throw userError
        
        user.value = userData.user
        console.log('User authenticated:', user.value.email)
      } else {
        user.value = null
        console.log('No authenticated user found')
      }
      
      return user.value
    } catch (err) {
      console.error('Error checking authentication status:', err)
      error.value = 'Failed to check authentication status'
      return null
    } finally {
      loading.value = false
      isInitialized.value = true
    }
  }
  
  // Login with Google
  const loginWithGoogle = async () => {
    try {
      loading.value = true
      error.value = null
      
      // Save current path for redirect after auth
      const redirectPath = window.location.pathname
      localStorage.setItem('authRedirectPath', redirectPath)
      console.log('Starting Google auth flow, saved redirect path:', redirectPath)
      
      // Configure redirect URL with origin
      const redirectUrl = `${window.location.origin}/auth/callback`
      
      // Start OAuth flow
      const { data, error: authError } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl,
          scopes: 'email profile',
          queryParams: {
            prompt: 'select_account', // Forces account selection
            access_type: 'offline'    // Request a refresh token
          }
        }
      })
      
      if (authError) throw authError
      return data
    } catch (err) {
      console.error('Error signing in with Google:', err)
      error.value = err.message || 'Failed to sign in with Google'
      throw err
    } finally {
      loading.value = false
    }
  }
  
  // Sign out
  const logout = async () => {
    try {
      loading.value = true
      const { error: signOutError } = await supabase.auth.signOut({
        scope: 'global' // Sign out from all tabs/devices
      })
      
      if (signOutError) throw signOutError
      // Clear global email on logout
      clearEmail()
      user.value = null
      console.log('User signed out successfully')
    } catch (err) {
      console.error('Error signing out:', err)
      error.value = 'Failed to sign out'
    } finally {
      loading.value = false
    }
  }
  
  // Check if user has a draft application and get email
  const checkForDraft = async (email) => {
    if (!email) {
      console.warn('checkForDraft called with no email address')
      return null
    }
    
    console.log('🔍 Checking for draft application for email:', email)
    
    try {
      const { data, error } = await supabase
        .from('admissions')
        .select('id, email, form_data, is_submitted')
        .eq('email', email)
        .single()
      
      if (error && error.code !== 'PGRST116') {
        console.error('Error checking for draft:', error)
        return null
      }
      
      // Log the found email for debugging
      if (data) {
        console.log('Found draft with email:', data.email || data.form_data?.email)
        
        // Return primary email from the data
        return {
          ...data,
          primaryEmail: data.email || data.form_data?.email || email
        }
      }
      
      console.log('No draft found for email:', email)
      return null
    } catch (err) {
      console.error('Failed to check for draft application:', err)
      return null
    }
  }

  // New function to explicitly log the current user information
  const logCurrentUser = () => {
    if (user.value) {
      console.log('==== CURRENT AUTHENTICATED USER DETAILS ====')
      console.log('🔹 User ID:', user.value.id)
      console.log('📧 Email:', user.value.email)
      console.log('🔐 Auth Provider:', user.value.app_metadata?.provider || 'unknown')
      console.log('👤 Name:', user.value.user_metadata?.full_name || 'unknown')
      console.log('🕒 Last Sign In:', user.value.last_sign_in_at ? new Date(user.value.last_sign_in_at).toLocaleString() : 'unknown')
      console.log('=============================================')
      return user.value.email
    } else {
      console.log('❌ No user is currently authenticated')
      return null
    }
  }

  // Enhanced session persistence check
  const ensureSessionPersistence = async () => {
    logDebug('ensureSessionPersistence: Attempting to get current session from Supabase.');
    try {
      const { data, error: getSessionError } = await supabase.auth.getSession();

      if (getSessionError) {
        console.error('❌ ensureSessionPersistence: Error getting session from Supabase:', getSessionError);
        // Even if getSession fails, we might still have a token in localStorage from a previous successful store.
        // So, we don't return false immediately here.
      }
      
      if (data?.session) {
        logDebug('🔒 ensureSessionPersistence: Valid session found from Supabase. Expires at:', new Date(data.session.expires_at * 1000).toLocaleString());
        
        try {
          const sessionString = JSON.stringify({
            access_token: data.session.access_token,
            refresh_token: data.session.refresh_token,
            user: data.session.user,
            expires_at: data.session.expires_at, // Include expires_at for better debugging
            persisted_at: new Date().toISOString() // Add a timestamp for when we persisted it
          });
          localStorage.setItem('supabase.auth.token', sessionString);
          logDebug('✅ ensureSessionPersistence: Session successfully stored/updated in localStorage.');
        } catch (e) {
          console.error('⚠️ ensureSessionPersistence: Failed to manually store session in localStorage:', e);
          // This is a critical point of failure if localStorage is not writable.
        }
        
        if (!user.value && data.session.user) {
          user.value = data.session.user;
          logDebug('👤 ensureSessionPersistence: User state synchronized from Supabase session.');
        }
        return true
      } else {
        logDebug('⚠️ ensureSessionPersistence: No valid session found from Supabase. Will rely on localStorage recovery if token exists.');
        // If Supabase returns no session, it doesn't mean localStorage is empty.
        // The recovery mechanism later in onMounted will handle checking localStorage.
        return false
      }
    } catch (err) {
      console.error('❌ ensureSessionPersistence: Critical error during Supabase getSession or processing:', err);
      return false
    }
  }

  // Listen for auth state changes with improved handling
  onMounted(() => {
    logDebug('useAuth composable mounted, setting up auth listener. Current host:', window.location.hostname);
    
    // Immediate session check
    ensureSessionPersistence()
    
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        logDebug('📣 Auth state changed:', event, session ? 'Session exists' : 'No session');
        
        if (event === 'SIGNED_IN' && session) {
          const { data: { user: authUser } } = await supabase.auth.getUser()
          user.value = authUser
          console.log('👋 User signed in - Email:', authUser.email)
          logCurrentUser()
          
          // Ensure session persistence after sign in
          setTimeout(() => {
            ensureSessionPersistence()
          }, 500)
        } else if (event === 'TOKEN_REFRESHED' && session) {
          console.log('🔄 Session token refreshed')
          user.value = session.user
        } else if (event === 'SIGNED_OUT') {
          console.log('👋 User signed out')
          user.value = null
          
          // Clear any manually stored session data
          try {
            localStorage.removeItem('supabase.auth.token')
          } catch (e) {
            console.error('Failed to clear localStorage:', e)
          }
        }
      }
    )
    
    // Initial check with delay to ensure initialization
    setTimeout(() => {
      checkUser().then(currentUser => {
        if (currentUser) {
          logDebug('Initial auth check - Found authenticated user:', currentUser.email);
        } else {
          logDebug('Initial auth check - No authenticated user found. Attempting recovery from localStorage.');
          
          // Try to recover from localStorage if available
          try {
            logDebug('Attempting session recovery in', window.location.hostname);
            const storedSession = localStorage.getItem('supabase.auth.token');
            
            if (storedSession) {
              logDebug('Found stored session data, attempting recovery:', storedSession.substring(0, 100) + '...'); // Log a snippet
              
              try {
                const parsedSession = JSON.parse(storedSession);
                logDebug('Session parsed successfully:', !!parsedSession);
                
                if (parsedSession?.user?.email) {
                  logDebug('Recovered user email from storage:', parsedSession.user.email);
                  
                  // Create a temporary user object with the recovered email
                  user.value = {
                    email: parsedSession.user.email,
                    id: parsedSession.user.id || 'recovered',
                    user_metadata: parsedSession.user.user_metadata || {},
                    app_metadata: parsedSession.user.app_metadata || { provider: 'recovered' },
                    recovery_source: 'localStorage'
                  };
                  
                  // Force events to be dispatched regardless of environment
                  try {
                    logDebug('Dispatching auth:user:recovered event for:', parsedSession.user.email);
                    const recoveredEvent = new CustomEvent('auth:user:recovered', { 
                      detail: { email: parsedSession.user.email } 
                    });
                    window.dispatchEvent(recoveredEvent);
                    logDebug('auth:user:recovered event dispatched successfully.');
                    
                    // Add global flags for debugging from console
                    window.__AUTH_RECOVERY_ATTEMPTED = true;
                    window.__AUTH_RECOVERY_EMAIL = parsedSession.user.email;
                    logDebug('Global debug flags set: __AUTH_RECOVERY_ATTEMPTED, __AUTH_RECOVERY_EMAIL');

                  } catch (eventErr) {
                    console.error('[AUTH_ERROR] Failed to dispatch recovery events:', eventErr);
                  }
                  
                  logDebug('📩 User session partially recovered from localStorage - Email:', parsedSession.user.email);
                  
                  // Schedule a check for drafts associated with this email
                  setTimeout(async () => {
                    logDebug('Checking for draft for recovered user:', parsedSession.user.email);
                    const draft = await checkForDraft(parsedSession.user.email);
                    if (draft) {
                      logDebug('Found draft application for recovered user:', draft.id);
                      // Emit an event that the form page can listen for
                      const draftEvent = new CustomEvent('auth:draft:found', { 
                        detail: { draftId: draft.id, email: parsedSession.user.email } 
                      });
                      window.dispatchEvent(draftEvent);
                      logDebug('auth:draft:found event dispatched for draft ID:', draft.id);
                    }
                  }, 1000);

                  // Additional direct action - try to redirect if needed, as a fallback
                  setTimeout(() => {
                    logDebug('Post-recovery: Checking if redirect is needed.');
                    try {
                      const redirectPath = localStorage.getItem('authRedirectPath');
                      if (redirectPath && redirectPath !== '/' && redirectPath !== window.location.pathname) {
                        logDebug('Post-recovery: Redirecting to saved path:', redirectPath);
                        // window.location.href = redirectPath; // Use with caution, might cause loops if not handled well
                      } else {
                        logDebug('Post-recovery: No redirect path found or current path is the redirect path.');
                      }
                    } catch (redirectError) {
                      console.error('[AUTH_ERROR] Error during post-recovery redirect check:', redirectError);
                    }
                  }, 1500); // Slightly later than draft check

                } else {
                  logDebug('No user email found in parsed session.');
                }
              } catch (parseErr) {
                console.error('[AUTH_ERROR] Failed to parse stored session from localStorage:', parseErr, 'Stored session snippet:', storedSession.substring(0, 100) + '...');
                localStorage.removeItem('supabase.auth.token'); // Clear corrupted token
                logDebug('Removed potentially corrupted supabase.auth.token from localStorage.');
              }
            } else {
              logDebug('No stored session (supabase.auth.token) found in localStorage for recovery.');
            }
          } catch (e) {
            console.error('[AUTH_ERROR] Critical error during localStorage session recovery attempt:', e);
          }
        }
      });
    }, 500);
    
    // Cleanup subscription on unmount
    return () => {
      if (subscription) {
        logDebug('Cleaning up auth subscription')
        subscription.unsubscribe()
      }
    }
  })
  
  return {
    user,
    loading,
    error,
    loginWithGoogle,
    logout,
    checkUser,
    checkForDraft,
    logCurrentUser,
    ensureSessionPersistence // Expose this new function
  }
}
