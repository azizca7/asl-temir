import { NextResponse } from "next/server"
import { addServerOrder } from "@/lib/server-storage"

async function sendTelegramMessage(message: string) {
  const TELEGRAM_BOT_TOKEN = "7561232365:AAEDALROepMhw5J7tJZPjbeBZwOdDXUM5kU"
  const TELEGRAM_CHAT_ID = "5337229589"

  try {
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

    if (response.ok) {
      return { success: true, data: responseData }
    } else {
      return { success: false, error: responseData }
    }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : "Noma'lum xatolik" }
  }
}

export async function POST(request: Request) {
  try {
    console.log("📤 POST /api/cart-orders - Savat buyurtmasi...")

    const body = await request.json()
    const { cartItems, customerInfo, totalPrice, totalItems } = body
    console.log("📤 Savat buyurtma ma'lumotlari:", { totalItems, totalPrice })

    const orderData = {
      productName: `Savat buyurtmasi (${totalItems} ta buyum)`,
      quantity: totalItems,
      customerInfo,
      totalPrice,
      cartDetails: cartItems,
    }

    const newOrder = await addServerOrder(orderData)

    if (!newOrder) {
      console.error("❌ Savat buyurtmasini saqlashda xatolik")
      return NextResponse.json({ error: "Buyurtmani saqlashda xatolik" }, { status: 500 })
    }

    console.log("📦 Savat buyurtmasi saqlandi:", newOrder)

    const cartItemsList = cartItems
      .map((item: any) => `• ${item.productName} - ${item.quantity} dona × ${item.price}`)
      .join("\n")

    const telegramMessage = `
🛒 <b>YANGI SAVAT BUYURTMASI!</b>

📦 <b>Mahsulotlar:</b>
${cartItemsList}

🔢 <b>Jami buyumlar:</b> ${totalItems} ta
💰 <b>Jami narx:</b> ${totalPrice}

👤 <b>Mijoz ma'lumotlari:</b>
• <b>Ism:</b> ${customerInfo.firstName} ${customerInfo.lastName}
• <b>Telefon:</b> ${customerInfo.phone}
• <b>Manzil:</b> ${customerInfo.address}

📝 <b>Qo'shimcha:</b> ${customerInfo.notes || "Yo'q"}

📅 <b>Sana:</b> ${newOrder.date}
🕐 <b>Vaqt:</b> ${newOrder.time}

#savat #buyurtma #yangi #asiltemir
    `

    const telegramResult = await sendTelegramMessage(telegramMessage)

    if (telegramResult.success) {
      console.log("✅ Savat buyurtmasi Telegram xabar muvaffaqiyatli yuborildi!")
    } else {
      console.error("❌ Savat buyurtmasi Telegram xabar yuborishda xatolik:", telegramResult.error)
    }

    return NextResponse.json(newOrder, { status: 201 })
  } catch (error) {
    console.error("❌ POST /api/cart-orders xatolik:", error)
    return NextResponse.json(
      {
        error: "Savat buyurtmasini yaratishda xatolik",
        details: error instanceof Error ? error.message : "Noma'lum xatolik",
      },
      { status: 500 },
    )
  }
}
