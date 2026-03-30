export default defineEventHandler(async () => {
    return prisma.contact.findMany({
        orderBy: { createdAt: "desc" },
    });
});
