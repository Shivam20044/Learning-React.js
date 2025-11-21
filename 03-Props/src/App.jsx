import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <>
    <div className='parent'>
      <Card user='Shivam' age={21} img='https://images.unsplash.com/photo-1662569147974-e1d38128cc02?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDE0fENEd3V3WEpBYkV3fHxlbnwwfHx8fHw%3D'/>
      <Card user='Shashank' age={21} img='https://plus.unsplash.com/premium_photo-1737109193379-3ecf2fd3359a?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDIyfENEd3V3WEpBYkV3fHxlbnwwfHx8fHw%3D'/>
    </div>
    </>
    
  )
}

export default App