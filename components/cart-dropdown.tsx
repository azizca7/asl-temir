"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Plus, Minus, Trash2, ArrowRight } from "lucide-react"
import { CartStorage } from "@/lib/cart-storage"
import type { CartItem } from "@/types"

interface CartDropdownProps {
  onCartUpdate?: () => void
}

export default function CartDropdown({ onCartUpdate }: CartDropdownProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [cartCount, setCartCount] = useState(0)
  const [isOpen, setIsOpen] = useState(false)

  const loadCartItems = () => {
    const items = CartStorage.getItems()
    const count = CartStorage.getItemsCount()
    setCartItems(items)
    setCartCount(count)
  }

  useEffect(() => {
    loadCartItems()
  }, [])

  const handleQuantityChange = (productId: number, newQuantity: number) => {
    if (newQuantity < 1) return

    const success = CartStorage.updateQuantity(productId, newQuantity)
    if (success) {
      loadCartItems()
      if (onCartUpdate) {
        onCartUpdate()
      }
    }
  }

  const handleRemoveItem = (productId: number) => {
    const success = CartStorage.removeItem(productId)
    if (success) {
      loadCartItems()
      if (onCartUpdate) {
        onCartUpdate()
      }
    }
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm" className="relative bg-transparent">
          <ShoppingCart className="h-4 w-4" />
          {cartCount > 0 && (
            <Badge className="absolute -top-2 -right-2 bg-red-500 text-white text-xs h-5 w-5 flex items-center justify-center p-0 rounded-full">
              {cartCount}
            </Badge>
          )}
        </Button>
      </SheetTrigger>

      <SheetContent side="right" className="w-full sm:w-[400px] flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Savat ({cartCount} ta buyum)
          </SheetTitle>
        </SheetHeader>

        {cartItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
            <ShoppingCart className="h-16 w-16 text-gray-300 mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">Savat bo'sh</h3>
            <p className="text-gray-500 mb-6">Hozircha savatda hech qanday mahsulot yo'q</p>
            <Link href="/products" onClick={() => setIsOpen(false)}>
              <Button className="bg-blue-600 hover:bg-blue-700">Mahsulotlarni ko'rish</Button>
            </Link>
          </div>
        ) : (
          <div className="flex-1 flex flex-col">
            <ScrollArea className="flex-1 -mx-6 px-6">
              <div className="space-y-4 py-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-16 h-16 relative rounded-md overflow-hidden bg-white">
                      <Image
                        src={item.productImage || "/placeholder.svg?height=64&width=64"}
                        alt={item.productName}
                        fill
                        className="object-cover"
                        onError={(e) => {
                          e.currentTarget.src = "/placeholder.svg?height=64&width=64"
                        }}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm truncate">{item.productName}</h4>
                      <p className="text-blue-600 font-semibold text-sm">{item.price}</p>

                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleQuantityChange(item.productId, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className="h-6 w-6 p-0"
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleQuantityChange(item.productId, item.quantity + 1)}
                            className="h-6 w-6 p-0"
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>

                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveItem(item.productId)}
                          className="h-6 w-6 p-0 text-red-500 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>

                      <div className="text-right mt-1">
                        <p className="text-sm font-semibold">
                          {(Number.parseFloat(item.price.replace(/[^\d]/g, "")) * item.quantity).toLocaleString()} so'm
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="border-t pt-4 space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-semibold">Jami:</span>
                <span className="text-xl font-bold text-blue-600">{CartStorage.getTotal().toLocaleString()} so'm</span>
              </div>

              <div className="space-y-2">
                <Link href="/cart" onClick={() => setIsOpen(false)}>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    Savatni ko'rish
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/products" onClick={() => setIsOpen(false)}>
                  <Button variant="outline" className="w-full bg-transparent">
                    Xarid davom etish
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
