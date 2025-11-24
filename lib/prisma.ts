import { PrismaClient as PC } from '@prisma/client'

declare global {
  // eslint-disable-next-line no-var
  var __prisma: PC | undefined
}

export const prisma = globalThis.__prisma ?? new PC()

if (process.env.NODE_ENV !== 'production') {
  globalThis.__prisma = prisma
}

export type PrismaClient = PC