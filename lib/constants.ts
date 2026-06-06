// Application constants
export const APP_CONFIG = {
  name: "Po'lat Asboblar",
  description: "Sifat va ishonch",
  contact: {
    phone: "+998 90 123 45 67",
    email: "info@polatasboblar.uz",
    address: "Toshkent viloyati, Chirchiq shahri, Sanoat ko'chasi 15-uy",
  },
  telegram: {
    botToken: "7561232365:AAEDALROepMhw5J7tJZPjbeBZwOdDXUM5kU",
    chatId: "5337229589",
    botUsername: "asil_temir_bot",
  },
} as const

export const CATEGORIES = ["Boltalar", "Qishloq xo'jaligi", "Bog'dorchilik"] as const

export const ORDER_STATUSES: OrderStatus[] = ["Yangi", "Jarayonda", "Tayyor", "Yetkazildi"]

export const ROUTES = {
  home: "/",
  products: "/products",
  about: "/about",
  contact: "/contact",
  cart: "/cart",
  login: "/login",
  admin: "/admin",
} as const

import type { OrderStatus } from "@/types"
