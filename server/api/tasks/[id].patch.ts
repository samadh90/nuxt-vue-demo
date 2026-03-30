export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))
  const body = await readBody<{ title?: string; done?: boolean }>(event)

  return prisma.task.update({
    where: { id },
    data: body,
  })
})
