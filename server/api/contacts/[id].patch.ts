export default defineEventHandler(async (event) => {
    const id = Number(getRouterParam(event, "id"));
    const body = await readBody<{ read: boolean }>(event);

    return prisma.contact.update({
        where: { id },
        data: { read: body.read },
    });
});
