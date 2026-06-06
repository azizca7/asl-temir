"use client"

import type React from "react"

import { useState } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Wrench, MapPin, Phone, Mail } from "lucide-react"
import CartDropdown from "@/components/cart-dropdown"

export default function ContactPage() {
  const pathname = usePathname()
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        alert("Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog'lanamiz.")
        setFormData({ name: "", phone: "", email: "", message: "" })
      } else {
        alert("Xatolik yuz berdi. Iltimos qaytadan urinib ko'ring.")
      }
    } catch (error) {
      console.error("Xabar yuborishda xatolik:", error)
      alert("Xatolik yuz berdi. Iltimos qaytadan urinib ko'ring.")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3">
              <Wrench className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Po'lat Asboblar</h1>
                <p className="text-sm text-gray-600">Sifat va ishonch</p>
              </div>
            </Link>
            <nav className="hidden md:flex space-x-8 items-center">
              <Link
                href="/"
                className={`transition-colors ${
                  pathname === "/"
                    ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1"
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                Bosh sahifa
              </Link>
              <Link
                href="/products"
                className={`transition-colors ${
                  pathname === "/products"
                    ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1"
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                Mahsulotlar
              </Link>
              <Link
                href="/about"
                className={`transition-colors ${
                  pathname === "/about"
                    ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1"
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                Biz haqimizda
              </Link>
              <Link
                href="/contact"
                className={`transition-colors ${
                  pathname === "/contact"
                    ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1"
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                Aloqa
              </Link>
              <CartDropdown />
              <Link href="/login">
                <Button variant="outline" size="sm">
                  Kirish
                </Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Biz bilan bog'laning</h1>
            <p className="text-xl text-gray-600">Savollaringiz bo'lsa, biz bilan bog'laning</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <Card className="p-6">
              <CardHeader>
                <CardTitle>Xabar yuborish</CardTitle>
                <CardDescription>Biz sizga tez orada javob beramiz</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Ismingiz *</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Ismingizni kiriting"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Telefon raqam *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+998 90 123 45 67"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email (ixtiyoriy)</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="message">Xabar *</Label>
                    <Textarea
                      id="message"
                      rows={4}
                      placeholder="Xabaringizni yozing..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                    Xabar yuborish
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="p-6">
                <div className="flex items-center space-x-4">
                  <MapPin className="h-8 w-8 text-blue-600" />
                  <div>
                    <h3 className="font-semibold">Manzil</h3>
                    <p className="text-gray-600">Toshkent viloyati, Chirchiq shahri, Sanoat ko'chasi 15-uy</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center space-x-4">
                  <Phone className="h-8 w-8 text-blue-600" />
                  <div>
                    <h3 className="font-semibold">Telefon</h3>
                    <p className="text-gray-600">+998 90 123 45 67</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center space-x-4">
                  <Mail className="h-8 w-8 text-blue-600" />
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <p className="text-gray-600">info@polatasboblar.uz</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-blue-50">
                <h3 className="font-semibold mb-2">Ish vaqti</h3>
                <div className="space-y-1 text-gray-600">
                  <p>Dushanba - Juma: 8:00 - 18:00</p>
                  <p>Shanba: 8:00 - 14:00</p>
                  <p>Yakshanba: Dam olish kuni</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
