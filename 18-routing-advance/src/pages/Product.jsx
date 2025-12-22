import React from 'react'
import {Link, Outlet} from 'react-router-dom'

const Product = () => {
  return (
    <div>
        {/* <h1>Product</h1> */}
        <div className='flex gap-20 justify-center mt-5 font-bold'>
            <Link to='/product/men'>Men's Collection</Link>
            <Link to='/product/women'>Women's Collection</Link>
        </div>

        <Outlet/>
    </div>
  )
}

export default Product