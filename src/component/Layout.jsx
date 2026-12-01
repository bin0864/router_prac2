import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from './Header'

const Layout = ({cartCount}) => {
  return (
    <div className='layout'>
      <Header cartCount={cartCount}/>
      <main className='content'>
        <Outlet/>
      </main>
    </div>
  )
}

export default Layout