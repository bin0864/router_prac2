import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { menus } from '../data/menu'
import { useCart } from '../context/CartContext'

const DetailPage = () => {
  const { id } = useParams()
  const [count, setCount] = useState<number>(1)
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const menu = menus.find((m) => m.id === Number(id))

  if (!menu) {
    return (
      <div className="empty">
        <p>없는 메뉴에요</p>
        <Link to="/" className="btn">
          홈으로 가기
        </Link>
      </div>
    )
  }

  const handleAdd = () => {
    addToCart(menu, count)
    navigate('/cart')
  }

  return (
    <>
      <p className="back">
        <button
          className="link-btn"
          onClick={() => navigate(-1)}
        >
          ‹ 메뉴로 돌아가기
        </button>
      </p>

      <section className="detail">
        <p
          className="image"
          style={{ backgroundColor: menu.color }}
        >
          {menu.emoji}
        </p>

        <div className="info">
          <h2 className="name">{menu.name}</h2>

          <p className="price">
            {menu.price.toLocaleString()}원
          </p>

          <p className="text">{menu.desc}</p>
        </div>

        <div className="qty-row">
          <span>수량</span>

          <div className="qty">
            <button
              onClick={() => setCount((prev) => prev - 1)}
              disabled={count === 1}
              aria-label="수량 감소"
            >
              -
            </button>

            <span>{count}</span>

            <button
              onClick={() => setCount((prev) => prev + 1)}
              aria-label="수량 증가"
            >
              +
            </button>
          </div>
        </div>

        <button
          className="btn full"
          onClick={handleAdd}
        >
          {(menu.price * count).toLocaleString()}원 담기
        </button>
      </section>
    </>
  )
}

export default DetailPage