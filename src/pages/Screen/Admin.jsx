import React from 'react'
import style from '../../styles/css/admin.module.css'

export default function Admin() {
  return (
<div className='bod'>
<div className={style.card}>
  <div className={style.container}>
    <p>UserName : </p>
    <input/> 
    <p>Password: </p>
    <input/> 
  </div>
</div>
</div>
  )
}
