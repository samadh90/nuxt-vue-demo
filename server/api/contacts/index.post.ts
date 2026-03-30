export default defineEventHandler(async (event) => {
    const body = await readBody<{ name: string; email: string; message: string }>(event);

    if (!body?.name?.trim() || !body?.email?.trim() || !body?.message?.trim()) {
        throw createError({ statusCode: 400, message: "All fields are required" });
    }

    return prisma.contact.create({
        data: {
            name: body.name.trim(),
            email: body.email.trim(),
            message: body.message.trim(),
        },
    });
});
