import './App.scss'
import { Routes, Route, Navigate } from 'react-router-dom'
import MenuPage from './pages/MenuPage'
import DonePage from './pages/DonePage'
import NotFound from './pages/NotFound'
import DetailPage from './pages/DetailPage'
import CartPage from './pages/CartPage'
import Layout from './component/Layout'
import { useState, useEffect } from 'react'
import type { CartItem, Menu } from './type'

function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const savedCart = localStorage.getItem('pasta-cart')
      return savedCart ? JSON.parse(savedCart) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('pasta-cart', JSON.stringify(cart))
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

  const cartCount = cart.reduce((sum, item) => sum + item.count, 0)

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

  return (
    <>
      <Routes>
        <Route element={<Layout cartCount={cartCount} />}>
          <Route path="/" element={<MenuPage />} />

          <Route
            path="/menu/:id"
            element={<DetailPage onAdd={addToCart} />}
          />

          <Route
            path="/cart"
            element={
              <CartPage
                cart={cart}
                onChangeCount={changeCount}
                onRemove={removeFromCart}
                onClear={clearCart}
              />
            }
          />

          <Route path="/done" element={<DonePage />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  )
}

export default App