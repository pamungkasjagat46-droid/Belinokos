// app/api/auth/register/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { createHash } from 'crypto'

export async function POST(req: Request) {
  try {
    const { email, password, name } = await req.json()
    if (!email || !password || password.length < 6) {
      return NextResponse.json({ error: 'PASSWORD_MIN_6' }, { status: 400 })
    }
    const cleanEmail = email.toLowerCase().trim()
    const exists = await prisma.user.findUnique({ where: { email: cleanEmail } })
    if (exists) {
      return NextResponse.json({ error: 'EMAIL_UDAH_DAFTAR' }, { status: 400 })
    }

    const user = await prisma.user.create({
      data: {
        email: cleanEmail,
        password: createHash('sha256').update(password).digest('hex'),
        name: name || null,
        balance: 0,
        role: 'USER',
      }
    })

    const res = NextResponse.json({
      success: true,
      user: { id: user.id, email: user.email, name: user.name, balance: 0 }
    })
    res.cookies.set('userId', user.id, {
      httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 7
    })
    return res
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
