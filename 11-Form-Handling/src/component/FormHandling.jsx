import React from 'react'

const FormHandling = () => {
  function submitFun(e){
    e.preventDefault()
    console.log("form submitted")
  }
  return (
    <div>
      <form onSubmit={(e)=>{
        submitFun(e)
      }} >
        <input type="text" placeholder='Enter your name' name="" id="" />
        <button>Submit</button>
      </form>
       
    </div>
  )
}

export default FormHandling