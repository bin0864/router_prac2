import { Link, NavLink } from 'react-router-dom'

type HeaderProps={
  cartCount:number
}

const Header = ({cartCount}:HeaderProps) => {
  return (
    <header className='header'>
      <h1 className='logo'>
        <Link to="/">
          🍽️PASTA ROOM
        </Link>
      </h1>
      <nav className="nav">
        <NavLink to="/" end>메뉴</NavLink>
        <NavLink to="/cart">장바구니
          <span className="badge">
            {cartCount}
          </span>
        </NavLink>
      </nav>
    </header>
  )
}

export default Header