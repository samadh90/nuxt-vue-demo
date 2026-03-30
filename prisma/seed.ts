import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import { PrismaClient } from '../generated/prisma/client'
import path from 'node:path'

const dbUrl = `file:${path.resolve(process.cwd(), 'dev.db')}`
const adapter = new PrismaBetterSqlite3({ url: dbUrl })
const prisma = new PrismaClient({ adapter })

async function main() {
  // Tasks
  await prisma.task.createMany({
    data: [
      { title: 'Set up the project', done: true },
      { title: 'Add Tailwind CSS', done: true },
      { title: 'Build the contact form', done: false },
      { title: 'Write the README', done: false },
      { title: 'Deploy to production', done: false },
    ],
  })

  // Contacts
  await prisma.contact.createMany({
    data: [
      {
        name: 'Alice Dupont',
        email: 'alice@example.com',
        message: 'Hello! I am interested in your services.',
        read: true,
      },
      {
        name: 'Bob Martin',
        email: 'bob@example.com',
        message: 'Can we schedule a call to discuss the project?',
        read: false,
      },
      {
        name: 'Carol Smith',
        email: 'carol@example.com',
        message: 'Great work on the demo!',
        read: false,
      },
    ],
  })

  console.log('Seeded tasks and contacts.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
