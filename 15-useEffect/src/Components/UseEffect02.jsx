import React from 'react'
import { useState,useEffect } from 'react'

const UseEffect02 = () => {
  const [num, setnum] = useState(0)
  
      useEffect(function(){
          console.log('use effect is running...');
      },[]) //if we pass dependency array then this useEffect work only once and if pass something to the array then it run when the state of something changes 
  
    return (
      <div>
          <h1>{num}</h1>
          <button onClick={()=>{
              setnum(num+1)
          }}>Click</button>
      </div>
    )
}

export default UseEffect02