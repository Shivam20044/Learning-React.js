import React from 'react'

const OnclickFun = () => {
    function btnClick(){
        console.log("btn clicked")
    }
  return (
    <div>
        <button onClick={btnClick} className='btn'>
            click here
        </button>
        <button onDoubleClick={()=>{
            console.log("btn clicked twice");
        }} className='btn'>
            Double Click
        </button>
    </div>
  )
}

export default OnclickFun