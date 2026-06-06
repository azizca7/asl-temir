export class TelegramService {
  private static readonly BOT_TOKEN = "7561232365:AAEDALROepMhw5J7tJZPjbeBZwOdDXUM5kU"
  private static readonly CHAT_ID = "5337229589"

  static async sendMessage(message: string): Promise<{ success: boolean; error?: string }> {
    try {
      const url = `https://api.telegram.org/bot${this.BOT_TOKEN}/sendMessage`

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: this.CHAT_ID,
          text: message,
          parse_mode: "HTML",
        }),
      })

      if (response.ok) {
        return { success: true }
      } else {
        const errorData = await response.text()
        return { success: false, error: errorData }
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      }
    }
  }

  static formatOrderMessage(order: any): string {
    const isCartOrder = order.cartDetails && order.cartDetails.length > 0

    if (isCartOrder) {
      const itemsList = order.cartDetails
        .map((item: any) => `• ${item.productName} - ${item.quantity} dona × ${item.price}`)
        .join("\n")

      return `
🛒 <b>YANGI SAVAT BUYURTMASI!</b>

📦 <b>Mahsulotlar:</b>
${itemsList}

🔢 <b>Jami buyumlar:</b> ${order.quantity} ta
💰 <b>Jami narx:</b> ${order.totalPrice}

👤 <b>Mijoz ma'lumotlari:</b>
• <b>Ism:</b> ${order.customerInfo.firstName} ${order.customerInfo.lastName}
• <b>Telefon:</b> ${order.customerInfo.phone}
• <b>Manzil:</b> ${order.customerInfo.address}

📝 <b>Qo'shimcha:</b> ${order.customerInfo.notes || "Yo'q"}

📅 <b>Sana:</b> ${order.date}
🕐 <b>Vaqt:</b> ${order.time}

#savat #buyurtma #yangi
      `
    } else {
      return `
🛒 <b>YANGI BUYURTMA!</b>

📦 <b>Mahsulot:</b> ${order.productName}
🔢 <b>Miqdor:</b> ${order.quantity} dona
💰 <b>Narx:</b> ${order.totalPrice}

👤 <b>Mijoz ma'lumotlari:</b>
• <b>Ism:</b> ${order.customerInfo.firstName} ${order.customerInfo.lastName}
• <b>Telefon:</b> ${order.customerInfo.phone}
• <b>Manzil:</b> ${order.customerInfo.address}

📝 <b>Qo'shimcha:</b> ${order.customerInfo.notes || "Yo'q"}

📅 <b>Sana:</b> ${order.date}
🕐 <b>Vaqt:</b> ${order.time}

#buyurtma #yangi
      `
    }
  }
}
