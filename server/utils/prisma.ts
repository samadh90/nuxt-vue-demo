import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import { PrismaClient } from '../../generated/prisma/client'
import path from 'node:path'

const dbUrl = `file:${path.resolve(process.cwd(), 'dev.db')}`

const prismaClientSingleton = () => {
  const adapter = new PrismaBetterSqlite3({ url: dbUrl })
  return new PrismaClient({ adapter })
}

declare const globalThis: {
  prisma?: PrismaClient
} & typeof global

const prisma = globalThis.prisma ?? prismaClientSingleton()

if (process.env.NODE_ENV !== 'production') {
  globalThis.prisma = prisma
}

export default prisma
