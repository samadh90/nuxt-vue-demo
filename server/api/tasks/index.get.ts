export default defineEventHandler(async () => {
  return prisma.task.findMany({ orderBy: { createdAt: 'desc' } })
})
