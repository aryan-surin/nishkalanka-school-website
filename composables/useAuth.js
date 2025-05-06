import { ref, readonly } from 'vue'

export function useAuth() {
  const user = ref(null)
  const loading = ref(true)
  const error = ref(null)
  
  const { client: supabase } = useSupabase()
  
  // Check if user is already logged in
  const checkUser = async () => {
    try {
      loading.value = true
      const { data } = await supabase.auth.getSession()
      user.value = data?.session?.user || null
      return user.value
    } catch (err) {
      console.error('Error checking authentication status:', err)
      error.value = 'Failed to check authentication status'
      return null
    } finally {
      loading.value = false
    }
  }
  
  // Login with Google
  const loginWithGoogle = async (options = {}) => {
    try {
      loading.value = true
      error.value = null
      
      // Save current path for redirect after auth
      const currentPath = window.location.pathname
      if (currentPath !== '/auth/callback') {
        localStorage.setItem('auth_redirect', currentPath)
      }
      
      const { error: authError } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
          ...options  // Pass any additional options like prompt: 'select_account'
        }
      })
      
      if (authError) throw authError
      
      // The redirect will happen automatically
      return true
    } catch (err) {
      console.error('Login error:', err)
      error.value = err.message || 'Failed to sign in with Google'
      return false
    } finally {
      loading.value = false
    }
  }
  
  // Logout
  const logout = async () => {
    try {
      loading.value = true
      await supabase.auth.signOut()
      user.value = null
      return true
    } catch (err) {
      console.error('Logout error:', err)
      error.value = err.message || 'Failed to sign out'
      return false
    } finally {
      loading.value = false
    }
  }
  
  // Initialize on page load
  if (process.client) {
    onMounted(async () => {
      await checkUser()
      
      // Set up auth state change listener
      const { data: { subscription } } = supabase.auth.onAuthStateChange(
        (event, session) => {
          user.value = session?.user || null
        }
      )
      
      // Clean up subscription on component unmount
      onUnmounted(() => {
        subscription.unsubscribe()
      })
    })
  }
  
  return {
    user: readonly(user),
    loading: readonly(loading),
    error: readonly(error),
    loginWithGoogle,
    logout,
    checkUser,
  }
}
