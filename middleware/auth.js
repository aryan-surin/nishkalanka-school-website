/**
 * Authentication Middleware
 * 
 * Purpose: Protects routes that require user authentication
 * 
 * Dependencies:
 * - useAuth composable for authentication state
 * 
 * Usage:
 * Add to page: definePageMeta({ middleware: 'auth' })
 * 
 * Behavior:
 * - If user is authenticated: Allow navigation
 * - If user is not authenticated: Redirect to home page
 */

export default defineNuxtRouteMiddleware(async (to, from) => {
  // Only run on client side
  if (process.server) return

  const { user, initAuth } = useAuth()

  // Initialize auth state if not already done
  await initAuth()

  // Check if user is authenticated
  if (!user.value) {
    // User is not authenticated, redirect to home
    return navigateTo('/', {
      replace: true
    })
  }

  // User is authenticated, allow navigation
  return
})
