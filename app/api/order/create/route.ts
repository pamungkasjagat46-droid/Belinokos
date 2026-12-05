// app/api/order/create/route.ts - VERSI AMAN
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSessionUser } from '@/lib/auth'

export async function POST(req: Request) {
  try {
    // 1. Wajib login - userId diambil dari cookie, BUKAN dari body
    const user = await getSessionUser()
    if (!user) {
      return NextResponse.json({ error: 'LOGIN_DULU' }, { status: 401 })
    }

    const body = await req.json()
    // Support 2 cara kirim dari frontend: serviceId baru, atau service lama
    const serviceId = body.serviceId || body.service_id
    const serviceName = body.service

    // 2. Cari Service di database
    let service = null
    if (serviceId) {
      service = await prisma.service.findUnique({ where: { id: serviceId } })
    } else if (serviceName) {
      service = await prisma.service.findFirst({
        where: { OR: [{ service_code: serviceName }, { name: serviceName }] }
      })
    }
    if (!service || !service.is_active) {
      return NextResponse.json({ error: 'SERVICE_TIDAK_ADA' }, { status: 404 })
    }

    // 3. Harga dari DATABASE, bukan dari frontend biar gak bisa dihack jadi 0
    const price = service.price

    // 4. Cek saldo user
    const dbUser = await prisma.user.findUnique({ where: { id: user.id } })
    if (!dbUser || dbUser.balance < price) {
      return NextResponse.json({ error: 'SALDO_KURANG' }, { status: 400 })
    }

    // 5. Transaksi: potong saldo + potong stok + bikin order
    const order = await prisma.$transaction(async (tx) => {
      const updatedUser = await tx.user.update({
        where: { id: user.id },
        data: { balance: { decrement: price } }
      })

      // Catat mutasi saldo - field sesuai schema lu: amount, balanceAfter, note
      await tx.balanceMutation.create({
        data: {
          userId: user.id,
          type: 'order',
          amount: -price,
          balanceAfter: updatedUser.balance,
          note: `Order ${service.name} - ${service.country_code}`
        } as any
      })

      if (service.stock > 0) {
        await tx.service.update({
          where: { id: service.id },
          data: { stock: { decrement: 1 } }
        })
      }

      return tx.order.create({
        data: {
          userId: user.id,
          serviceId: service.id,
          phone: null,
          otp: null,
          price: price,
          status: 'waiting',
          expires_at: new Date(Date.now() + 10 * 60 * 1000) // 10 menit
        }
      })
    })

    return NextResponse.json({ success: true, order })

  } catch (e: any) {
    console.error(e)
    // Kalau type BalanceMutation beda enum, errornya bakal keliatan di Vercel log
    return NextResponse.json({ error: e.message || 'GAGAL_BUAT_ORDER' }, { status: 500 })
  }
}
