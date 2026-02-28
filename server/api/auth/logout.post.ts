export default defineEventHandler(async (event) => {
  deleteCookie(event, 'citysync_session', { path: '/' })
  deleteCookie(event, 'citysync_logged_in', { path: '/' })
  return { ok: true }
})
