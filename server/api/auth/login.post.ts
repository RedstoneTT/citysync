export default defineEventHandler(async (event) => {
  const body = await readBody<{ username?: string; password?: string }>(event)

  const username = body?.username
  const password = body?.password

  if (username !== 'admin' || password !== '1234') {
    throw createError({ statusCode: 401, statusMessage: 'Invalid credentials' })
  }

  setCookie(event, 'citysync_session', 'admin', {
    httpOnly: true,
    sameSite: 'lax',
    path: '/'
  })

  setCookie(event, 'citysync_logged_in', '1', {
    httpOnly: false,
    sameSite: 'lax',
    path: '/'
  })

  return { user: { username: 'admin' } }
})
