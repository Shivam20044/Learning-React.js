import React from 'react'
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex justify-between bg-cyan-500 px-8 py-4'>
        <h2 className='text-xl font-bold '>Coding</h2>
        <div className='flex gap-10 '>
          <Link className='text-xl font-medium' to='/'>Home</Link>
          <Link className='text-xl font-medium' to='/about'>About</Link>
          <Link className='text-xl font-medium' to='/product'>Product</Link>
          <Link className='text-xl font-medium' to='/contact'>Contact</Link>
          
        </div>
    </div>
  )
}

export default Navbar