import { Link, useNavigate } from 'react-router-dom'
import type { OrderInfo } from '../type'
import { useCart } from '../context/CartContext'

const CartPage = () => {
  const {
    cart,
    cartCount,
    changeCount,
    removeFromCart,
    clearCart
  } = useCart()

  const navigate = useNavigate()

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.count,
    0
  )

  const handleOrder = () => {
    const order: OrderInfo = {
      count: cartCount,
      total: totalPrice
    }

    navigate('/done', { state: order })
    clearCart()
  }

  if (cart.length === 0) {
    return (
      <div className="empty">
        <p className="empty-icon">🛒</p>
        <p>장바구니가 비어 있어요</p>

        <Link to="/" className="btn">
          메뉴 보러 가기
        </Link>
      </div>
    )
  }

  return (
    <div>
      <h2 className="page-title">장바구니</h2>

      <p className="desc">
        담은 메뉴를 확인하고 주문하세요
      </p>

      <div className="cart-layout">
        <ul className="cart-list">
          {cart.map((item) => (
            <li className="cart-item" key={item.id}>
              <p
                className="thumb"
                style={{ backgroundColor: item.color }}
              >
                {item.emoji}
              </p>

              <div className="info">
                <h2 className="name">{item.name}</h2>

                <p className="option">
                  {item.price.toLocaleString()}원
                </p>

                <div className="qty small">
                  <button
                    onClick={() => changeCount(item.id, -1)}
                    aria-label={`${item.name} 수량 감소`}
                  >
                    -
                  </button>

                  <span>{item.count}</span>

                  <button
                    onClick={() => changeCount(item.id, 1)}
                    aria-label={`${item.name} 수량 증가`}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="cart-actions">
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                  aria-label={`${item.name} 삭제`}
                >
                  ×
                </button>

                <p className="item-price">
                  {(item.price * item.count).toLocaleString()}원
                </p>
              </div>
            </li>
          ))}
        </ul>

        <aside className="summary">
          <h3>주문 요약</h3>

          <p className="row">
            <span>총 수량</span>
            <span>{cartCount}개</span>
          </p>

          <p className="row sum">
            <span>합계</span>

            <span>
              <strong>
                {totalPrice.toLocaleString()}원
              </strong>
            </span>
          </p>

          <button
            className="full btn"
            onClick={handleOrder}
          >
            주문하기
          </button>

          <Link to="/" className="more">
            + 메뉴 더 담기
          </Link>
        </aside>
      </div>
    </div>
  )
}

export default CartPage