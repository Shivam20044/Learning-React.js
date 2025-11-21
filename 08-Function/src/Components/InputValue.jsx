import React from 'react'

const InputValue = () => {
  return (
    <div>
        <input onChange={function(elem){
            console.log(elem.target.value)

        }} type="text"  placeholder='Enter the value'/>
    </div>
  )
}

export default InputValue