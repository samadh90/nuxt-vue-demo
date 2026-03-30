export default defineEventHandler((event) => {
  if (!event.path.startsWith('/api/')) return

  const secret = useRuntimeConfig().apiSecret
  const token = getHeader(event, 'authorization')?.replace('Bearer ', '')

  if (token !== secret) {
    throw createError({ statusCode: 401, message: 'Unauthorized' })
  }
})
