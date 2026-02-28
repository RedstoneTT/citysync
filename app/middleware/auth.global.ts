export default defineNuxtRouteMiddleware(async (to) => {
  const publicPaths = ['/', '/home', '/login', '/items', '/contact']

  if (publicPaths.includes(to.path)) {
    return
  }

  // Check cookie first (quick check)
  const loggedIn = useCookie('citysync_logged_in')
  
  if (loggedIn.value !== '1') {
    return navigateTo({ path: '/login', query: { redirect: to.fullPath } })
  }

  // Also verify actual Supabase session
  try {
    const supabase = useSupabaseClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      // Clear invalid cookie and redirect
      loggedIn.value = null
      return navigateTo({ path: '/login', query: { redirect: to.fullPath } })
    }
  } catch (error) {
    // Clear cookie on error and redirect
    loggedIn.value = null
    return navigateTo({ path: '/login', query: { redirect: to.fullPath } })
  }
})
