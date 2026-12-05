import { NextResponse } from "next/server"
import { prisma } from "../../../../lib/prisma"

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { country, service, duration } = body

    const order = await prisma.order.create({
      data: {
        country,
        service,
        duration: duration || "20min",
        status: "WAITING_OTP",
        price: 5000,
      },
    })
    return NextResponse.json({ success: true, order })
  } catch (e: any) {
    return NextResponse.json({ success: false, message: e.message }, { status: 500 })
  }
}
