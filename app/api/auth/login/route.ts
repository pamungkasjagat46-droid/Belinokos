// app/api/auth/login/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { createHash } from 'crypto'

function hash(pw: string) {
  return createHash('sha256').update(pw).digest('hex')
}

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json()
    if (!email || !password) {
      return NextResponse.json({ error: 'EMAIL_PASSWORD_WAJIB' }, { status: 400 })
    }

    const user = await prisma.user.findUnique({ where: { email: email.toLowerCase().trim() } })
    if (!user || !user.isActive) {
      return NextResponse.json({ error: 'USER_TIDAK_ADA' }, { status: 404 })
    }

    // Support 2 tipe: password lama yang masih polos, dan password baru yang di-hash
    const ok = user.password === password || user.password === hash(password)
    if (!ok) {
      return NextResponse.json({ error: 'PASSWORD_SALAH' }, { status: 401 })
    }

    const res = NextResponse.json({
      success: true,
      user: { id: user.id, email: user.email, name: user.name, balance: user.balance, role: user.role }
    })
    // Ini cookie yang dibaca sama lib/auth.ts
    res.cookies.set('userId', user.id, {
      httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 7
    })
    return res
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
