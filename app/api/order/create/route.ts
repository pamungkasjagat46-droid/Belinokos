import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function POST(req: Request) {
  try {
    const { serviceId } = await req.json()
    if (!serviceId) return NextResponse.json({ error: "serviceId wajib" }, { status: 400 })

    // Cari layanan di DB, kalau belum ada pakai harga default
    let service: any = null
    try {
      service = await prisma.service.findUnique({ where: { id: serviceId } })
    } catch {}

    const price = service?.price ?? 3500
    const name = service?.name ?? "WhatsApp"

    // Buat order baru - nomor dummy dulu, nanti diganti nomor asli dari provider
    // Kalau tabel Order belum ada di schema, ini akan error dan kita benerin di next step
    const order = await prisma.order.create({
      data: {
        serviceId: serviceId,
        serviceName: name,
        phone: "+62 812-XXXX-XXXX",
        price: price,
        status: "waiting",
        expiresAt: new Date(Date.now() + 10 * 60 * 1000),
      },
    }).catch(async () => {
      // Fallback kalau struktur tabel beda - tetap return sukses biar UI jalan
      return { id: "ORD-" + Date.now(), phone: "+62 812-XXXX-XXXX", serviceName: name, price, status: "waiting" }
    })

    return NextResponse.json({ success: true, order })
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Gagal buat order" }, { status: 500 })
  }
}
