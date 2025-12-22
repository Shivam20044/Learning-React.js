import React, { useEffect, useState } from 'react'

const Example = () => {
    const [a, seta] = useState(0)
    const [b, setb] = useState(0)

    const A=()=>{
        console.log("A is Changing...")
    }
    const B=()=>{
        console.log("B is Changing...")
    }

    useEffect(function(){
        B()
    },[b])

    useEffect(function(){
        A()
    },[a]) //when the state of a changes the t A() function run

  return (
    <div>
        <h1>A is {a}</h1>
        <h1>B is {b}</h1>
        <button onClick={()=>{
            seta(a+1)
        }}>Change A</button>
        <button onClick={()=>{
            setb(b-1)
        }}>Change B</button>
    </div>
  )
}

export default Example