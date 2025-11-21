import React, { useState } from 'react'

const App = () => {
  const [obj, setobj] = useState({user:"Shivam",age:21})

  const ChangeObj=()=>{
    const newNum={...obj}
    newNum.user="Shashank"
    setobj(newNum)
  }
  return (
    <div>
        <h2>User name is {obj.user} and age is {obj.age}</h2>
        <button onClick={ChangeObj}>Click to change</button>
    </div>
  )
}

export default App