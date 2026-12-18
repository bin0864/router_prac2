import { menus, categories } from '../data/menu'
import { Link, useSearchParams } from 'react-router-dom'

import type { Tab } from '../type'

const MenuPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get("category") || "전체"

  const selectCategory = (c: Tab) => {
    if(c === '전체'){
      setSearchParams({})
    }else{
      setSearchParams({category:c})
    }
  }

  const showMenus =
    category === '전체' ? menus : menus.filter((m) => m.category === category)

  return (
    <div>
      <h2 className="page-title">메뉴를 골라주세요</h2>
      <p className="desc">
        원하시는 메뉴를 골라보세요.
      </p>
      <div className="tabs">
        {categories.map((c) => (
          <button
            key={c}
            className={c === category ? "tab active" : "tab"}
            onClick={() => selectCategory(c)}
          >{c}</button>
        ))}
      </div>
      <ul className="menu-grid">
        {showMenus.map((m) => (
          <li key={m.id} className='menu-card'>
            <Link to={`/menu/${m.id}`}>
              <p className="image" style={{ backgroundColor: m.color }}>
                {m.emoji}
              </p>
              <h3 className='name'>{m.name}</h3>
              <p className="price">{m.price.toLocaleString()}원</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default MenuPage