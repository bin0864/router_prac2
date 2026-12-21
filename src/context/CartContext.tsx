import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { CartItem, Menu } from '../type'

type CartContextValue = {
  cart: CartItem[]
  cartCount: number
  addToCart: (menu: Menu, count: number) => void
  changeCount: (id: number, delta: 1 | -1) => void
  removeFromCart: (id: number) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

const CART_KEY = 'pasta-cart'

function loadCart(): CartItem[] {
  try {
    const saved = localStorage.getItem(CART_KEY)

    if (saved === null) return []

    const parsed = JSON.parse(saved)

    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

type CartProviderProps = {
  children: ReactNode
}

export function CartProvider({ children }: CartProviderProps) {
  const [cart, setCart] = useState<CartItem[]>(loadCart)

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }, [cart])

  const addToCart = (menu: Menu, count: number) => {
    setCart((prev) => {
      const found = prev.find((item) => item.id === menu.id)

      if (found) {
        return prev.map((item) =>
          item.id === menu.id
            ? { ...item, count: item.count + count }
            : item
        )
      }

      return [...prev, { ...menu, count }]
    })
  }

  const changeCount = (id: number, delta: 1 | -1) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, count: item.count + delta }
            : item
        )
        .filter((item) => item.count > 0)
    )
  }

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

  const clearCart = () => {
    setCart([])
  }

  const cartCount = cart.reduce((sum, item) => sum + item.count, 0)

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        addToCart,
        changeCount,
        removeFromCart,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)

  if (context === null) {
    throw new Error('useCart must be used within CartProvider')
  }

  return context
}