import { useLocation, Link, Navigate } from 'react-router-dom'

import type { OrderInfo } from '../type'

const DonePage=()=> {
  const location=useLocation()
  const order = location.state as OrderInfo | null

  if (!order || typeof order.count !== 'number' || typeof order.total !== 'number' || order.count <= 0) {
    return <Navigate to="/" replace />
  }

  const { count, total } = order

  return (
    <section className='done'>
      <p className="check">🧑‍🍳</p>
      <h2>주문 완료!</h2>
      <p className="number">
        총 <strong>{count}</strong>개 {total.toLocaleString()}원
      </p>
      <p className="done-text">
        메뉴가 준비되면 불러드릴게요.
        <br />
        잠시만 기다려 주세요.
      </p>
      <Link to='/' className='btn'>처음으로</Link>
    </section>
  )
}

export default DonePage