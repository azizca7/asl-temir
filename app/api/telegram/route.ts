import { NextResponse } from "next/server"

// Telegram bot ma'lumotlari
const TELEGRAM_BOT_TOKEN = "7561232365:AAEDALROepMhw5J7tJZPjbeBZwOdDXUM5kU"
const TELEGRAM_CHAT_ID = "5337229589"

export async function POST(request: Request) {
  try {
    const { message } = await request.json()

    console.log("Telegram xabar yuborilmoqda:", message)
    console.log("Bot Token:", TELEGRAM_BOT_TOKEN.substring(0, 10) + "...")
    console.log("Chat ID:", TELEGRAM_CHAT_ID)

    const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`

    const response = await fetch(telegramUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: "HTML",
      }),
    })

    const responseData = await response.text()
    console.log("Telegram API javobi:", responseData)

    if (response.ok) {
      console.log("Telegram xabar muvaffaqiyatli yuborildi!")
      return NextResponse.json({ success: true, data: responseData })
    } else {
      console.error("Telegram API xatolik:", responseData)
      return NextResponse.json(
        {
          error: "Telegram xabar yuborishda xatolik",
          details: responseData,
          status: response.status,
        },
        { status: 500 },
      )
    }
  } catch (error) {
    console.error("Telegram xabar yuborishda xatolik:", error)
    return NextResponse.json(
      {
        error: "Server xatolik",
        details: error instanceof Error ? error.message : "Noma'lum xatolik",
      },
      { status: 500 },
    )
  }
}

// Test uchun GET method ham qo'shamiz
export async function GET() {
  try {
    const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getMe`

    const response = await fetch(telegramUrl)
    const data = await response.json()

    if (response.ok) {
      return NextResponse.json({
        success: true,
        bot_info: data,
        message: "Bot ishlayapti!",
      })
    } else {
      return NextResponse.json(
        {
          error: "Bot ma'lumotlarini olishda xatolik",
          details: data,
        },
        { status: 500 },
      )
    }
  } catch (error) {
    return NextResponse.json(
      {
        error: "Bot tekshirishda xatolik",
        details: error instanceof Error ? error.message : "Noma'lum xatolik",
      },
      { status: 500 },
    )
  }
}
