// lib/auth.ts
import { cookies } from 'next/headers'
import { prisma } from './prisma'

// Ambil user yang lagi login dari cookie 'userId'
// Ini nyambung sama schema lu yang sekarang (tanpa JWT dulu biar gak ribet)
export async function getSessionUser() {
  const cookieStore = await cookies()
  const userId = cookieStore.get('userId')?.value
  if (!userId) return null

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, email: true, role: true, balance: true }
  })
  return user
}

// Buat proteksi API Admin - kalau bukan ADMIN langsung error
export async function requireAdmin() {
  const user = await getSessionUser()
  if (!user) throw new Error('UNAUTHORIZED')
  if ((user as any).role !== 'ADMIN') throw new Error('FORBIDDEN')
  return user
}
