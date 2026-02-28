export default defineNuxtPlugin(async () => {
  const { refresh } = useAuth()
  
  // Refresh auth state on app initialization
  await refresh().catch(() => {})
})
