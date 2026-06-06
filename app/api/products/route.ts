import { NextResponse } from "next/server"
import { Database } from "@/lib/database"
import type { ApiResponse, Product } from "@/types"

export async function GET(): Promise<NextResponse<ApiResponse<Product[]>>> {
  try {
    const products = await Database.getProducts()

    return NextResponse.json({
      success: true,
      data: products,
    })
  } catch (error) {
    console.error("GET /api/products error:", error)

    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch products",
        data: [],
      },
      { status: 500 },
    )
  }
}

export async function POST(request: Request): Promise<NextResponse<ApiResponse<Product>>> {
  try {
    const body = await request.json()

    const requiredFields = ["name", "description", "price", "category", "stock"]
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

    if (!body.images || body.images.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "At least one image is required",
        },
        { status: 400 },
      )
    }

    const product = await Database.createProduct(body)

    return NextResponse.json(
      {
        success: true,
        data: product,
        message: "Product created successfully",
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("POST /api/products error:", error)

    return NextResponse.json(
      {
        success: false,
        error: "Failed to create product",
      },
      { status: 500 },
    )
  }
}
