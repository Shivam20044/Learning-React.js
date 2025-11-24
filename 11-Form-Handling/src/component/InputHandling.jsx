import React, { useState } from 'react'

const InputHandling = () => {
    
    const [title, settitle] = useState('')

    function submitFun(e){
    e.preventDefault()
    console.log("form submitted by",title)
    settitle('') // we want when we submit the form input value get cleaned so by using this that would happen
  }

  return (
    <div>
        <h2>Input Handling by Two way binding</h2>
        <form onSubmit={(e)=>{
        submitFun(e)
      }} >
        <input
         type="text"
          placeholder='Enter your name'
          value={title}
          onChange={(e)=>{
            settitle(e.target.value)
            console.log(e.target.value)
          }}
          />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default InputHandling