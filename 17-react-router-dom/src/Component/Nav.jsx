import React from 'react'
import {Link} from 'react-router-dom'

const Nav = () => {
  return (
    <div>
      <div className='nav-bar'>
        <div className='name'>
          <h2>Coding</h2>
        </div>
        <div className='home'>
          <Link to='/'>Home</Link>
          <Link to='/about'>About</Link>
          <Link to='/contact'>Contact</Link>
          {/* <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a> */} 
          {/* by using <a></a> tag page get reload when we click on the href so instead of using 'a' tag we use 'link' tag */}
          
        </div>
      </div>
    </div>
  )
}

export default Nav