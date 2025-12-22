import React from 'react'
import UseEffect01 from './Components/useEffect01'
import UseEffect02 from './Components/useEffect02'
import Example from './Components/Example'


//useEffect Hook- it is used to handle the tasks or processes to run parallel in rendering process of the react and it is called "Mounting" and this is not generally use in react
const App = () => {
  return (
    <div>
      <UseEffect01/>
      <UseEffect02/>
      <Example/>
    </div>
    
  )
}

export default App