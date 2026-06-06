"use client"
import { usePathname } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Wrench, MapPin, Phone, Mail } from "lucide-react"
import CartDropdown from "@/components/cart-dropdown"

export default function AboutPage() {
  const pathname = usePathname()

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
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Biz Haqimizda</h1>
            <p className="text-xl text-gray-600">Sifat va xayriya faoliyati bizning asosiy tamoyillarimiz</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Bizning Tariximiz</h2>
              <p className="text-lg text-gray-600 mb-6">
                Bizning korxonamiz poyezd releslaridan yuqori sifatli qishloq xo'jaligi va bog'dorchilik asboblarini
                ishlab chiqaradi. Biz faqat sifatli mahsulot tayyorlash bilan chegaralanmay, jamiyatga ham hissa
                qo'shamiz.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Mahsulotlarimizning bir qismini qabristonlarga ehson qilish orqali, jamiyat a'zolariga yordam berishdan
                mamnunmiz. Bu bizning ijtimoiy mas'uliyatimizning bir qismidir.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Har bir mahsulotimiz poyezd releslarining mustahkam po'latidan tayyorlanadi, bu esa uzoq muddat xizmat
                qilishini ta'minlaydi.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Image
                src="/placeholder.svg?height=250&width=250"
                alt="Korxona rasmi"
                width={250}
                height={250}
                className="rounded-lg object-cover"
              />
              <Image
                src="/placeholder.svg?height=250&width=250"
                alt="Ishlab chiqarish jarayoni"
                width={250}
                height={250}
                className="rounded-lg object-cover"
              />
              <Image
                src="/placeholder.svg?height=250&width=250"
                alt="Tayyor mahsulotlar"
                width={250}
                height={250}
                className="rounded-lg object-cover"
              />
              <Image
                src="/placeholder.svg?height=250&width=250"
                alt="Xayriya faoliyati"
                width={250}
                height={250}
                className="rounded-lg object-cover"
              />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Bizning Manzil</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <MapPin className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Manzil</h3>
                <p className="text-gray-600">Toshkent viloyati, Chirchiq shahri, Sanoat ko'chasi 15-uy</p>
              </div>
              <div className="text-center">
                <Phone className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Telefon</h3>
                <p className="text-gray-600">+998 90 123 45 67</p>
              </div>
              <div className="text-center">
                <Mail className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Email</h3>
                <p className="text-gray-600">info@polatasboblar.uz</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
