"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Wrench, ShoppingCart, Plus, Minus, Trash2, Menu, ArrowLeft, CheckCircle } from "lucide-react"
import { usePathname } from "next/navigation"
import {
  getCartItems,
  updateCartItemQuantity,
  removeFromCart,
  clearCart,
  getCartTotal,
  type CartItem,
} from "@/lib/cart"

export default function CartPage() {
  const pathname = usePathname()
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderForm, setOrderForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
    notes: "",
  })

  useEffect(() => {
    loadCartItems()
  }, [])

  const loadCartItems = () => {
    setIsLoading(true)
    const items = getCartItems()
    setCartItems(items)
    setIsLoading(false)
  }

  const handleQuantityChange = (productId: number, newQuantity: number) => {
    if (newQuantity < 1) return

    const success = updateCartItemQuantity(productId, newQuantity)
    if (success) {
      loadCartItems()
    }
  }

  const handleRemoveItem = (productId: number) => {
    const success = removeFromCart(productId)
    if (success) {
      loadCartItems()
    }
  }

  const handleClearCart = () => {
    if (confirm("Savatni butunlay tozalashni xohlaysizmi?")) {
      const success = clearCart()
      if (success) {
        loadCartItems()
      }
    }
  }

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const orderData = {
      cartItems,
      customerInfo: orderForm,
      totalPrice: `${getCartTotal().toLocaleString()} so'm`,
      totalItems: cartItems.reduce((sum, item) => sum + item.quantity, 0),
    }

    try {
      const response = await fetch("/api/cart-orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      })

      const result = await response.json()

      if (response.ok) {
        alert(
          "✅ Buyurtmangiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog'lanamiz.\n\n📱 Telegram botga ham xabar yuborildi!",
        )
        clearCart()
        loadCartItems()
        setIsOrderModalOpen(false)
        setOrderForm({
          firstName: "",
          lastName: "",
          phone: "",
          address: "",
          notes: "",
        })
      } else {
        alert(`❌ Xatolik yuz berdi: ${result.error}\n\nIltimos qaytadan urinib ko'ring.`)
      }
    } catch (error) {
      console.error("❌ Buyurtma yuborishda xatolik:", error)
      alert("❌ Tarmoq xatoligi yuz berdi. Iltimos qaytadan urinib ko'ring.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const NavLinks = () => (
    <>
      <Link
        href="/"
        className={`transition-colors px-3 py-2 rounded-md ${
          pathname === "/"
            ? "text-blue-600 font-semibold bg-blue-50"
            : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
        }`}
      >
        Bosh sahifa
      </Link>
      <Link
        href="/products"
        className={`transition-colors px-3 py-2 rounded-md ${
          pathname === "/products"
            ? "text-blue-600 font-semibold bg-blue-50"
            : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
        }`}
      >
        Mahsulotlar
      </Link>
      <Link
        href="/about"
        className={`transition-colors px-3 py-2 rounded-md ${
          pathname === "/about"
            ? "text-blue-600 font-semibold bg-blue-50"
            : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
        }`}
      >
        Biz haqimizda
      </Link>
      <Link
        href="/contact"
        className={`transition-colors px-3 py-2 rounded-md ${
          pathname === "/contact"
            ? "text-blue-600 font-semibold bg-blue-50"
            : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
        }`}
      >
        Aloqa
      </Link>
      <Link
        href="/cart"
        className={`transition-colors px-3 py-2 rounded-md ${
          pathname === "/cart"
            ? "text-blue-600 font-semibold bg-blue-50"
            : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
        }`}
      >
        Savat ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})
      </Link>
      <Link href="/login">
        <Button variant="outline" size="sm" className="w-full md:w-auto bg-transparent">
          Kirish
        </Button>
      </Link>
    </>
  )

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center">
          <ShoppingCart className="h-8 w-8 animate-pulse mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Savat yuklanmoqda...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2 md:space-x-3">
              <Wrench className="h-6 w-6 md:h-8 md:w-8 text-blue-600" />
              <div>
                <h1 className="text-lg md:text-2xl font-bold text-gray-900">Po'lat Asboblar</h1>
                <p className="text-xs md:text-sm text-gray-600 hidden sm:block">Sifat va ishonch</p>
              </div>
            </Link>

            <nav className="hidden lg:flex space-x-2">
              <NavLinks />
            </nav>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="lg:hidden bg-transparent">
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col space-y-4 mt-8">
                  <NavLinks />
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <section className="py-6 md:py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center gap-4 mb-6 md:mb-8">
            <Link href="/products">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Mahsulotlarga qaytish
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Savat</h1>
              <p className="text-sm md:text-base text-gray-600">
                {cartItems.length} ta mahsulot, {cartItems.reduce((sum, item) => sum + item.quantity, 0)} ta buyum
              </p>
            </div>
          </div>

          {cartItems.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <ShoppingCart className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                <h2 className="text-xl font-semibold mb-2">Savat bo'sh</h2>
                <p className="text-gray-600 mb-6">Hozircha savatda hech qanday mahsulot yo'q</p>
                <Link href="/products">
                  <Button className="bg-blue-600 hover:bg-blue-700">Mahsulotlarni ko'rish</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="text-lg md:text-xl font-semibold">Jami: {getCartTotal().toLocaleString()} so'm</div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Button variant="outline" onClick={handleClearCart} size="sm">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Savatni tozalash
                  </Button>
                  <Button onClick={() => setIsOrderModalOpen(true)} className="bg-blue-600 hover:bg-blue-700">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Buyurtma berish
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id} className="overflow-hidden">
                    <CardContent className="p-4">
                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="w-full sm:w-24 h-48 sm:h-24 relative rounded-lg overflow-hidden bg-gray-100">
                          <Image
                            src={item.productImage || "/placeholder.svg?height=96&width=96"}
                            alt={item.productName}
                            fill
                            className="object-cover"
                            onError={(e) => {
                              e.currentTarget.src = "/placeholder.svg?height=96&width=96"
                            }}
                          />
                        </div>

                        <div className="flex-1 space-y-3">
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                            <div>
                              <h3 className="font-semibold text-base md:text-lg">{item.productName}</h3>
                              <p className="text-blue-600 font-bold text-sm md:text-base">{item.price}</p>
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleRemoveItem(item.productId)}
                              className="self-start"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleQuantityChange(item.productId, item.quantity - 1)}
                                disabled={item.quantity <= 1}
                                className="h-8 w-8 p-0"
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="font-semibold text-base w-8 text-center">{item.quantity}</span>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleQuantityChange(item.productId, item.quantity + 1)}
                                className="h-8 w-8 p-0"
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-sm md:text-base">
                                {(Number.parseFloat(item.price.replace(/[^\d]/g, "")) * item.quantity).toLocaleString()}{" "}
                                so'm
                              </p>
                              <p className="text-xs text-gray-500">
                                {item.quantity} × {item.price}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h3 className="font-semibold text-lg">Jami to'lov</h3>
                      <p className="text-sm text-gray-600">
                        {cartItems.reduce((sum, item) => sum + item.quantity, 0)} ta buyum
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-blue-600">{getCartTotal().toLocaleString()} so'm</p>
                      <Button onClick={() => setIsOrderModalOpen(true)} className="mt-2 bg-blue-600 hover:bg-blue-700">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Buyurtma berish
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </section>

      <Dialog open={isOrderModalOpen} onOpenChange={setIsOrderModalOpen}>
        <DialogContent className="sm:max-w-[500px] mx-4 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg md:text-xl">Buyurtma berish</DialogTitle>
            <DialogDescription className="text-sm md:text-base">
              Savat buyurtmasi uchun ma'lumotlaringizni to'ldiring
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmitOrder} className="space-y-4">
            <div className="bg-gray-50 p-3 md:p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Buyurtma xulosasi</h3>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Mahsulotlar soni:</span>
                  <span>{cartItems.length} ta</span>
                </div>
                <div className="flex justify-between">
                  <span>Jami buyumlar:</span>
                  <span>{cartItems.reduce((sum, item) => sum + item.quantity, 0)} ta</span>
                </div>
                <div className="flex justify-between font-semibold text-base border-t pt-2">
                  <span>Jami to'lov:</span>
                  <span className="text-blue-600">{getCartTotal().toLocaleString()} so'm</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName" className="text-sm md:text-base">
                  Ism *
                </Label>
                <Input
                  id="firstName"
                  value={orderForm.firstName}
                  onChange={(e) => setOrderForm({ ...orderForm, firstName: e.target.value })}
                  required
                  disabled={isSubmitting}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="lastName" className="text-sm md:text-base">
                  Familiya *
                </Label>
                <Input
                  id="lastName"
                  value={orderForm.lastName}
                  onChange={(e) => setOrderForm({ ...orderForm, lastName: e.target.value })}
                  required
                  disabled={isSubmitting}
                  className="mt-1"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="phone" className="text-sm md:text-base">
                Telefon raqam *
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+998 90 123 45 67"
                value={orderForm.phone}
                onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })}
                required
                disabled={isSubmitting}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="address" className="text-sm md:text-base">
                Manzil *
              </Label>
              <Textarea
                id="address"
                placeholder="To'liq manzilingizni kiriting"
                value={orderForm.address}
                onChange={(e) => setOrderForm({ ...orderForm, address: e.target.value })}
                required
                disabled={isSubmitting}
                className="mt-1 min-h-[80px]"
              />
            </div>

            <div>
              <Label htmlFor="notes" className="text-sm md:text-base">
                Qo'shimcha ma'lumot
              </Label>
              <Textarea
                id="notes"
                placeholder="Buyurtma haqida qo'shimcha ma'lumot (ixtiyoriy)"
                value={orderForm.notes}
                onChange={(e) => setOrderForm({ ...orderForm, notes: e.target.value })}
                disabled={isSubmitting}
                className="mt-1 min-h-[60px]"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsOrderModalOpen(false)}
                className="flex-1 order-2 sm:order-1"
                disabled={isSubmitting}
              >
                Bekor qilish
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-blue-600 hover:bg-blue-700 order-1 sm:order-2"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Yuborilmoqda...
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Buyurtma berish
                  </>
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
