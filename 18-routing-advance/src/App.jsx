import React from 'react'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import { Route, Routes } from 'react-router-dom'
import Notfound from './pages/Notfound'
import Product from './pages/Product'
import Men from './pages/Men'
import Women from './pages/Women'
import Coursedetail from './pages/Coursedetail'

const App = () => {
  return (
    <div className='h-screen bg-black text-white'>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/product' element={<Product/>}>
        {/* nested path- this is the second way and better way, in this always rember that in parent section use "Outlet" tag in the end */}
          <Route path='men' element={<Men/>}/>
          <Route path='women' element={<Women/>}/>
        </Route>


        <Route path='/contact' element={<Contact/>} />
        {/* dynamic routing */}
        <Route path='/contact/:id' element={<Coursedetail/>}/>
       
        {/* nested path this is the first ways
        <Route path='/product/men' element={<Men/>}/>
        <Route path='/product/women' element={<Women/>}/> */}

        <Route path='*' element={<Notfound/>} />
        {/* When there no route found then this above route work */}
      </Routes>
      <Footer/>
    </div>
  )
}

export default App