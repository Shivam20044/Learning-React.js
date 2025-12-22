import React, { useContext } from 'react'
import { ThemeDataContext } from '../context/ThemeContext'

const Navbar2 = () => {
  const data=useContext(ThemeDataContext);
  console.log(data)
  return (
    <div>
        <div className='nav2'>
            <h3>Home</h3>
            <h3>About</h3>
            <h3>Contact</h3>
            <h3>Product</h3>
            <h3>{data}</h3>
        </div>
    </div>
  )
}

export default Navbar2