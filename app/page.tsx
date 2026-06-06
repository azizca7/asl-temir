"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Heart, Wrench, Shield, Menu } from "lucide-react"
import CartDropdown from "@/components/cart-dropdown"

export default function HomePage() {
  const pathname = usePathname()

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

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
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

      <section className="py-12 md:py-20 px-4">
        <div className="container mx-auto text-center">
          <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-100">
            <Heart className="w-4 h-4 mr-1" />
            Xayriya faoliyati bilan shug'ullanamiz
          </Badge>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            Poyezd Releslaridan <br />
            <span className="text-blue-600">Sifatli Asboblar</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Biz poyezd releslaridan yuqori sifatli qishloq xo'jaligi va bog'dorchilik asboblarini tayyorlaymiz.
            Mahsulotlarimizning bir qismini qabristonlarga ehson qilamiz.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto">
                Mahsulotlarni ko'rish
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                Biz bilan bog'laning
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="text-center">
              <Shield className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Yuqori Sifat</h3>
              <p className="text-gray-600">Poyezd releslaridan tayyorlangan mustahkam asboblar</p>
            </div>
            <div className="text-center">
              <Wrench className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Professional Ishlov</h3>
              <p className="text-gray-600">Har bir mahsulot ehtiyotkorlik bilan ishlanadi</p>
            </div>
            <div className="text-center">
              <Heart className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Xayriya Faoliyati</h3>
              <p className="text-gray-600">Mahsulotlarimizning bir qismini ehson qilamiz</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-8 md:py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Wrench className="h-6 w-6" />
                <span className="text-xl font-bold">Po'lat Asboblar</span>
              </div>
              <p className="text-gray-400 text-sm">Poyezd releslaridan sifatli asboblar ishlab chiqaruvchi korxona</p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Sahifalar</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <Link href="/products" className="hover:text-white transition-colors">
                    Mahsulotlar
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-white transition-colors">
                    Biz haqimizda
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Aloqa
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="hover:text-white transition-colors">
                    Kirish
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Mahsulotlar</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Boltalar</li>
                <li>Teshalar</li>
                <li>Ketmonlar</li>
                <li>O'roqlar</li>
                <li>Uzumqaychilar</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Aloqa</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>+998 90 123 45 67</li>
                <li>info@polatasboblar.uz</li>
                <li>Chirchiq shahri, Sanoat ko'chasi 15</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 Po'lat Asboblar. Barcha huquqlar himoyalangan.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
