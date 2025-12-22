import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
    const navigate=useNavigate() //it is used to navigate to the routing 
    const buttonClick=()=>{
       navigate('/')
    }
  return (
    <div>
        <button onClick={buttonClick} className='bg-amber-600 rounded p-2 active:scale-95 m-2'>Return to Home Page</button>
        <button onClick={()=>{navigate(-1)}} className='bg-amber-600 rounded p-2 active:scale-95 ml-3 m-2'>Back</button>
        <h1>About</h1>
    </div>
  )
}

export default About