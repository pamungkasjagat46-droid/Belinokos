// trigger redeploy
import { NextResponse } from "next/server"
import { prisma } from "../../../../../lib/prisma"

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  try {
    const order = await prisma.order.findUnique({ where: { id: params.id } })
    if (!order) return NextResponse.json({ success: false, message: "Order not found" }, { status: 404 })
    return NextResponse.json({ success: true, order })
  } catch (e: any) {
    return NextResponse.json({ success: false, message: e.message }, { status: 500 })
  }
}
