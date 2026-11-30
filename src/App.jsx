import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './component/Header'
import MenuPage from './pages/MenuPage'
import DetailPage from './pages/DetailPage'
import DonePage from './pages/DonePage'
import CartPage from './pages/CartPage'
import NotFound from './pages/NotFound'
import './App.scss'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header cartCount={0} />
      <main className="content">
        <Routes>
          <Route path="/" element={<MenuPage />} />
          <Route path="/menu/:id" element={<DetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/done" element={<DonePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}

export default App
