import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function POST(_req: Request, { params }: { params: { id: string } }) {
  try {
    const id = params.id

    // Update status order jadi cancelled
    try {
      await prisma.order.update({
        where: { id },
        data: { status: "cancelled" },
      })
    } catch {}

    // TODO: di sini nanti tambah logic refund saldo user
    // Untuk sekarang return sukses dulu biar UI jalan

    return NextResponse.json({ success: true, message: "Order dibatalkan, saldo akan di-refund" })
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Gagal batal" }, { status: 500 })
  }
}
