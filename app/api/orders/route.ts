import { NextResponse } from "next/server"
import { Database } from "@/lib/database"
import { TelegramService } from "@/lib/telegram"
import type { ApiResponse, Order } from "@/types"

export async function GET(): Promise<NextResponse<ApiResponse<Order[]>>> {
  try {
    const orders = await Database.getOrders()

    return NextResponse.json({
      success: true,
      data: orders,
    })
  } catch (error) {
    console.error("GET /api/orders error:", error)

    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch orders",
        data: [],
      },
      { status: 500 },
    )
  }
}

export async function POST(request: Request): Promise<NextResponse<ApiResponse<Order>>> {
  try {
    const body = await request.json()

    const requiredFields = ["productName", "quantity", "customerInfo", "totalPrice"]
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          {
            success: false,
            error: `Missing required field: ${field}`,
          },
          { status: 400 },
        )
      }
    }

    const customerRequiredFields = ["firstName", "lastName", "phone", "address"]
    for (const field of customerRequiredFields) {
      if (!body.customerInfo[field]) {
        return NextResponse.json(
          {
            success: false,
            error: `Missing required customer field: ${field}`,
          },
          { status: 400 },
        )
      }
    }

    const order = await Database.createOrder(body)

    const message = TelegramService.formatOrderMessage(order)
    const telegramResult = await TelegramService.sendMessage(message)

    if (!telegramResult.success) {
      console.error("Telegram notification failed:", telegramResult.error)
    }

    return NextResponse.json(
      {
        success: true,
        data: order,
        message: "Order created successfully",
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("POST /api/orders error:", error)

    return NextResponse.json(
      {
        success: false,
        error: "Failed to create order",
      },
      { status: 500 },
    )
  }
}

export async function PUT(request: Request): Promise<NextResponse<ApiResponse<Order>>> {
  try {
    const body = await request.json()
    const { id, ...updates } = body

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          error: "Order ID is required",
        },
        { status: 400 },
      )
    }

    const order = await Database.updateOrder(id, updates)

    if (!order) {
      return NextResponse.json(
        {
          success: false,
          error: "Order not found",
        },
        { status: 404 },
      )
    }

    return NextResponse.json({
      success: true,
      data: order,
      message: "Order updated successfully",
    })
  } catch (error) {
    console.error("PUT /api/orders error:", error)

    return NextResponse.json(
      {
        success: false,
        error: "Failed to update order",
      },
      { status: 500 },
    )
  }
}
