import React, { useState } from 'react'
import Navbar from './components/Navbar'

const App = () => {
  //we know that we pass the props from parent to child but now we also do the reverse thing we send the props from child to parent
  const [theme, setTheme] = useState('Light')
  return (
    <div>
      <h1>Theme is {theme}</h1>
      <Navbar theme={theme} setheme={setTheme}/>
    </div>
  )
}

export default App