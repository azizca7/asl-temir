import type { CartItem } from "@/types"

const CART_KEY = "polat_asboblar_cart"

export class CartStorage {
  static getItems(): CartItem[] {
    if (typeof window === "undefined") return []

    try {
      const stored = localStorage.getItem(CART_KEY)
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  }

  static saveItems(items: CartItem[]): void {
    if (typeof window === "undefined") return

    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items))
    } catch (error) {
      console.error("Error saving cart:", error)
    }
  }

  static addItem(productId: number, productName: string, productImage: string, price: string, quantity = 1): boolean {
    try {
      const items = this.getItems()
      const existingItem = items.find((item) => item.productId === productId)

      if (existingItem) {
        existingItem.quantity += quantity
      } else {
        const newItem: CartItem = {
          id: Math.max(...items.map((item) => item.id), 0) + 1,
          productId,
          productName,
          productImage,
          price,
          quantity,
          addedAt: new Date().toISOString(),
        }
        items.push(newItem)
      }

      this.saveItems(items)
      return true
    } catch {
      return false
    }
  }

  static updateQuantity(productId: number, quantity: number): boolean {
    try {
      const items = this.getItems()
      const item = items.find((item) => item.productId === productId)

      if (item) {
        if (quantity <= 0) {
          return this.removeItem(productId)
        }
        item.quantity = quantity
        this.saveItems(items)
        return true
      }
      return false
    } catch {
      return false
    }
  }

  static removeItem(productId: number): boolean {
    try {
      const items = this.getItems()
      const filteredItems = items.filter((item) => item.productId !== productId)
      this.saveItems(filteredItems)
      return true
    } catch {
      return false
    }
  }

  static clear(): void {
    this.saveItems([])
  }

  static getItemsCount(): number {
    const items = this.getItems()
    return items.reduce((total, item) => total + item.quantity, 0)
  }

  static getTotal(): number {
    const items = this.getItems()
    return items.reduce((total, item) => {
      const price = Number.parseFloat(item.price.replace(/[^\d]/g, ""))
      return total + price * item.quantity
    }, 0)
  }
}
