import { NextResponse } from "next/server"
import { prisma } from "../../../../../lib/prisma"

export async function POST(_req: Request, { params }: { params: { id: string } }) {
  try {
    const order = await prisma.order.update({
      where: { id: params.id },
      data: { status: "CANCELLED" },
    })
    return NextResponse.json({ success: true, order })
  } catch (e: any) {
    return NextResponse.json({ success: false, message: e.message }, { status: 500 })
  }
}
