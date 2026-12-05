import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function POST(req: Request) {
  try {
   const { country, service, duration, userId, price } = await req.json()

const order = await prisma.order.create({
  data: {
    userId: userId,
    serviceId: service,
    status: "waiting",
    price: price,
    expires_at: new Date(Date.now() + 15 * 60 * 1000),
  },
})
    return NextResponse.json({ success: true, order })
  } catch (e: any) {
    return NextResponse.json({ success: false, message: e.message }, { status: 500 })
  }
}
