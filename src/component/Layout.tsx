import { Outlet } from 'react-router-dom'
import Header from './Header'
import { useCart } from '../context/CartContext'

const Layout = () => {
  const { cartCount } = useCart()

  return (
    <div className="layout">
      <Header cartCount={cartCount} />

      <main className="content">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout