export default defineEventHandler(async (event) => {
  const session = getCookie(event, 'citysync_session')
  if (session !== 'admin') {
    return { user: null }
  }

  return { user: { username: 'admin' } }
})
