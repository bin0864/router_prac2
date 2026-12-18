import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="empty">
      <p className="empty-icon">🍽️</p>
      <h2>페이지를 찾을 수 없어요</h2>
      <p>요청하신 페이지가 존재하지 않습니다.</p>
      <Link to="/" className="btn">메뉴 보러 가기</Link>
    </div>
  )
}

export default NotFound
