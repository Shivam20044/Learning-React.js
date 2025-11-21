import React from 'react'
import { useState } from 'react'

const WithUseState = () => {

    const [num, setnum] = useState(10)
    const [name, setname] = useState("Shivam")
    const [arr, setarr] = useState([20,30,40])
    function changeNum(){
        setnum(30)
        setname("Shashank")
        setarr([22,23,24])
    }
    
  return (
    <div>
        <h2>With useState</h2>
        <h3>This is the value of num={num} <br /> Name of user is {name} <br /> Array is {arr}</h3>
        <button onClick={changeNum}>Click</button>
    </div>
  )
}

export default WithUseState