import { Outlet } from 'react-router-dom'
import Header from './Header'
type LayoutProps={
  cartCount:number
}

const Layout = ({cartCount}:LayoutProps) => {
  return (
    <div className="layout">
        <Header cartCount={cartCount}/>
        <main className="content">
            <Outlet/>
        </main>
    </div>
  )
}

export default Layout