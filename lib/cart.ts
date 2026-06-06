export interface CartItem {
  id: number
  productId: number
  productName: string
  productImage: string
  price: string
  quantity: number
  addedAt: string
}

const getUserId = (): string => {
  if (typeof window === "undefined") return "default"

  let userId = localStorage.getItem("polat_asboblar_user_id")
  if (!userId) {
    userId = `user_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`
    localStorage.setItem("polat_asboblar_user_id", userId)
  }
  return userId
}

const getCartKey = (): string => {
  return `polat_asboblar_cart_${getUserId()}`
}

export const getCartItems = (): CartItem[] => {
  if (typeof window === "undefined") return []

  try {
    const stored = localStorage.getItem(getCartKey())
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error("Savatni yuklashda xatolik:", error)
    return []
  }
}

export const saveCartItems = (items: CartItem[]): boolean => {
  if (typeof window === "undefined") return false

  try {
    localStorage.setItem(getCartKey(), JSON.stringify(items))
    return true
  } catch (error) {
    console.error("Savatni saqlashda xatolik:", error)
    return false
  }
}

export const addToCart = (
  productId: number,
  productName: string,
  productImage: string,
  price: string,
  quantity = 1,
): boolean => {
  try {
    const cartItems = getCartItems()
    const existingItem = cartItems.find((item) => item.productId === productId)

    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      const newItem: CartItem = {
        id: Math.max(...cartItems.map((item) => item.id), 0) + 1,
        productId,
        productName,
        productImage,
        price,
        quantity,
        addedAt: new Date().toISOString(),
      }
      cartItems.push(newItem)
    }

    return saveCartItems(cartItems)
  } catch (error) {
    console.error("Savatga qo'shishda xatolik:", error)
    return false
  }
}

export const updateCartItemQuantity = (productId: number, quantity: number): boolean => {
  try {
    const cartItems = getCartItems()
    const item = cartItems.find((item) => item.productId === productId)

    if (item) {
      if (quantity <= 0) {
        return removeFromCart(productId)
      }
      item.quantity = quantity
      return saveCartItems(cartItems)
    }
    return false
  } catch (error) {
    console.error("Savat miqdorini yangilashda xatolik:", error)
    return false
  }
}

export const removeFromCart = (productId: number): boolean => {
  try {
    const cartItems = getCartItems()
    const filteredItems = cartItems.filter((item) => item.productId !== productId)
    return saveCartItems(filteredItems)
  } catch (error) {
    console.error("Savatdan o'chirishda xatolik:", error)
    return false
  }
}

export const clearCart = (): boolean => {
  try {
    return saveCartItems([])
  } catch (error) {
    console.error("Savatni tozalashda xatolik:", error)
    return false
  }
}

export const getCartItemsCount = (): number => {
  const items = getCartItems()
  return items.reduce((total, item) => total + item.quantity, 0)
}

export const getCartTotal = (): number => {
  const items = getCartItems()
  return items.reduce((total, item) => {
    const price = Number.parseFloat(item.price.replace(/[^\d]/g, ""))
    return total + price * item.quantity
  }, 0)
}
