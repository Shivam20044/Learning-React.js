import React, { useEffect, useState } from 'react'

//First use of useEffect- when the state is change the useEffect is runing 

const UseEffect01 = () => {

    const [num, setnum] = useState(0)

    useEffect(function(){
        console.log('use effect is running...');
    })

  return (
    <div>
        <h1>{num}</h1>
        <button onClick={()=>{
            setnum(num+1)
        }}>Click</button>
    </div>
  )
}

export default UseEffect01