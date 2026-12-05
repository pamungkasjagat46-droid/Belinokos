import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  try {
    const id = params.id
    if (!id) return NextResponse.json({ otp: null })

    // Cari order di DB
    let order: any = null
    try {
      order = await prisma.order.findUnique({ where: { id } })
    } catch {}

    // Kalau order belum ada di DB (masih demo), return null biar UI tetap polling
    if (!order) return NextResponse.json({ otp: null, status: "waiting" })

    return NextResponse.json({ otp: order.otp ?? null, status: order.status ?? "waiting", phone: order.phone })
  } catch (e: any) {
    return NextResponse.json({ otp: null, error: e?.message }, { status: 500 })
  }
}
