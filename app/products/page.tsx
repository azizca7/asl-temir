"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  Wrench,
  Plus,
  Minus,
  ShoppingCart,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Menu,
  RefreshCw,
} from "lucide-react"
import { usePathname } from "next/navigation"
import { CartStorage } from "@/lib/cart-storage"
import type { Product, CustomerInfo } from "@/types"
import CartDropdown from "@/components/cart-dropdown"

export default function ProductsPage() {
  const pathname = usePathname()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [currentImageIndex, setCurrentImageIndex] = useState<{ [key: number]: number }>({})
  const [orderForm, setOrderForm] = useState<CustomerInfo>({
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
    notes: "",
  })

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/products")
      const result = await response.json()

      if (result.success && Array.isArray(result.data)) {
        setProducts(result.data)
      } else {
        setProducts([])
      }
    } catch (error) {
      console.error("Error fetching products:", error)
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = (product: Product) => {
    const success = CartStorage.addItem(
      product.id,
      product.name,
      product.images[0] || "/placeholder.svg?height=300&width=300",
      product.price,
      1,
    )

    if (success) {
      alert(`✅ ${product.name} savatga qo'shildi!`)
    } else {
      alert("❌ Savatga qo'shishda xatolik yuz berdi!")
    }
  }

  const handleOrderClick = (product: Product) => {
    setSelectedProduct(product)
    setQuantity(1)
    setOrderForm({
      firstName: "",
      lastName: "",
      phone: "",
      address: "",
      notes: "",
    })
    setIsOrderModalOpen(true)
  }

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change
    if (newQuantity >= 1 && newQuantity <= (selectedProduct?.stock || 1)) {
      setQuantity(newQuantity)
    }
  }

  const nextImage = (productId: number, totalImages: number) => {
    setCurrentImageIndex((prev) => ({
      ...prev,
      [productId]: ((prev[productId] || 0) + 1) % totalImages,
    }))
  }

  const prevImage = (productId: number, totalImages: number) => {
    setCurrentImageIndex((prev) => ({
      ...prev,
      [productId]: ((prev[productId] || 0) - 1 + totalImages) % totalImages,
    }))
  }

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const orderData = {
      productName: selectedProduct?.name,
      quantity,
      customerInfo: orderForm,
      totalPrice: selectedProduct?.price,
    }

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      })

      const result = await response.json()

      if (result.success) {
        alert("✅ Buyurtmangiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog'lanamiz.")
        setIsOrderModalOpen(false)
        setOrderForm({
          firstName: "",
          lastName: "",
          phone: "",
          address: "",
          notes: "",
        })
      } else {
        alert(`❌ Xatolik: ${result.error}`)
      }
    } catch (error) {
      console.error("Order submission error:", error)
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
      <CartDropdown />
      <Link href="/login">
        <Button variant="outline" size="sm" className="w-full md:w-auto bg-transparent">
          Kirish
        </Button>
      </Link>
    </>
  )

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Mahsulotlar yuklanmoqda...</p>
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

            <nav className="hidden lg:flex space-x-2 items-center">
              <NavLinks />
            </nav>

            <div className="flex items-center gap-2 lg:hidden">
              <CartDropdown />
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="bg-transparent">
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
        </div>
      </header>

      <section className="py-6 md:py-12 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-2 md:mb-4">Bizning Mahsulotlar</h1>
            <p className="text-lg md:text-xl text-gray-600 mb-4">Poyezd releslaridan tayyorlangan sifatli asboblar</p>
            <Button onClick={fetchProducts} variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Yangilash ({products.length} ta mahsulot)
            </Button>
          </div>

          {products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg mb-4">Hozircha mahsulotlar yo'q</p>
              <Button onClick={fetchProducts}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Qayta yuklash
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
              {products.map((product) => (
                <Card
                  key={product.id}
                  className="overflow-hidden hover:shadow-lg transition-all duration-300 h-full flex flex-col"
                >
                  <div className="aspect-square relative group">
                    <Image
                      src={
                        product.images[currentImageIndex[product.id] || 0] || "/placeholder.svg?height=300&width=300"
                      }
                      alt={product.name}
                      fill
                      className="object-cover"
                      onError={(e) => {
                        e.currentTarget.src = "/placeholder.svg?height=300&width=300"
                      }}
                    />

                    {product.images.length > 1 && (
                      <>
                        <button
                          onClick={() => prevImage(product.id, product.images.length)}
                          className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-1.5 md:p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <ChevronLeft className="h-3 w-3 md:h-4 md:w-4" />
                        </button>
                        <button
                          onClick={() => nextImage(product.id, product.images.length)}
                          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-1.5 md:p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <ChevronRight className="h-3 w-3 md:h-4 md:w-4" />
                        </button>

                        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
                          {product.images.map((_, index) => (
                            <div
                              key={index}
                              className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full ${
                                index === (currentImageIndex[product.id] || 0) ? "bg-white" : "bg-white/50"
                              }`}
                            />
                          ))}
                        </div>
                      </>
                    )}
                  </div>

                  <CardHeader className="pb-2 flex-grow">
                    <div className="flex justify-between items-start gap-2">
                      <CardTitle className="text-base md:text-lg leading-tight">{product.name}</CardTitle>
                      <Badge variant="secondary" className="text-xs shrink-0">
                        {product.category}
                      </Badge>
                    </div>
                    <CardDescription className="text-sm line-clamp-2">{product.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <div className="flex justify-between items-center mb-3 md:mb-4">
                      <span className="text-lg md:text-2xl font-bold text-blue-600">{product.price}</span>
                      <div className="text-right">
                        <span className="text-xs md:text-sm text-gray-500">Omborda: {product.stock} dona</span>
                        {product.images.length > 1 && (
                          <div className="text-xs text-gray-400">{product.images.length} ta rasm</div>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        className="flex-1 bg-green-600 hover:bg-green-700 text-sm md:text-base py-2 md:py-2.5"
                        onClick={() => handleAddToCart(product)}
                        disabled={product.stock === 0}
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        {product.stock === 0 ? "Tugagan" : "Savatga"}
                      </Button>
                      <Button
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-sm md:text-base py-2 md:py-2.5"
                        onClick={() => handleOrderClick(product)}
                        disabled={product.stock === 0}
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        {product.stock === 0 ? "Tugagan" : "Buyurtma"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <Dialog open={isOrderModalOpen} onOpenChange={setIsOrderModalOpen}>
        <DialogContent className="sm:max-w-[500px] mx-4 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg md:text-xl">Buyurtma berish</DialogTitle>
            <DialogDescription className="text-sm md:text-base">
              {selectedProduct?.name} uchun buyurtma ma'lumotlarini to'ldiring
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmitOrder} className="space-y-4">
            <div className="bg-gray-50 p-3 md:p-4 rounded-lg">
              <div className="flex justify-between items-center gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm md:text-base truncate">{selectedProduct?.name}</h3>
                  <p className="text-blue-600 font-bold text-sm md:text-base">{selectedProduct?.price}</p>
                </div>
                <div className="flex items-center space-x-2 md:space-x-3 shrink-0">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    className="h-8 w-8 p-0"
                  >
                    <Minus className="h-3 w-3 md:h-4 md:w-4" />
                  </Button>
                  <span className="font-semibold text-base md:text-lg w-6 md:w-8 text-center">{quantity}</span>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= (selectedProduct?.stock || 1)}
                    className="h-8 w-8 p-0"
                  >
                    <Plus className="h-3 w-3 md:h-4 md:w-4" />
                  </Button>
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
