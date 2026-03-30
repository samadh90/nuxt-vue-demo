export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))
  await prisma.task.delete({ where: { id } })
  return { success: true }
})
