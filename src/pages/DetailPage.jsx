import React from 'react'
import { useParams } from 'react-router-dom'

const DetailPage=()=> {
  const {id}=useParams()
  return (
    <div>
      DetailPage{id}의 페이지
    </div>
  )
}

export default DetailPage