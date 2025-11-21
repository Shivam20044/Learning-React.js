import React from 'react'
import WithoutUseState from './Components/WithoutUseState'
import WithUseState from './Components/WithUseState'
import Counter from './Components/Counter'

const App = () => {
  return (
    <div>
      <WithoutUseState/>
      <WithUseState/>
      <Counter/>
    </div>
  )
}

export default App