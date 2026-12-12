import Image from 'next/image'
import React from 'react'

function Product(props) {
  return (
    <div className='border p-4'>
        <h1>{props.pname}</h1>
        <Image src={props.pimage} width="200" height="200" alt={props.pname} />
        <p>{props.pdetail}</p>
    </div>
  )
}

export default Product