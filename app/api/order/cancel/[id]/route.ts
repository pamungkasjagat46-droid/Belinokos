import { NextResponse } from "next/server"
import { prisma } from "../../../../../../lib/prisma"

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const order = await prisma.order.update({
      where: { id },
      data: { status: "cancelled" },
    })
    return NextResponse.json({ success: true, order })
  } catch (e: any) {
    return NextResponse.json({ success: false, message: e.message }, { status: 500 })
  }
}
