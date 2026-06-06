import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Bu yerda email yuborish yoki ma'lumotlar bazasiga saqlash mumkin
    console.log("Yangi xabar:", body)

    return NextResponse.json({ message: "Xabar muvaffaqiyatli yuborildi" }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Xatolik yuz berdi" }, { status: 500 })
  }
}
