import React, { useState } from 'react'

const Counter = () => {
    const [num, setnum] = useState(0)

    function increseNum(){
        setnum(num+1)
    }
    function decreaseNum(){
        setnum(num-1)
    }
    function resetNum(){
        setnum(0)
    }
  return (
    <div>
        <div className="main">
            <h1 className="count">{num}</h1>
            <div className="box">
                <button onClick={increseNum} className="res">Increase</button>
                <button onClick={decreaseNum} className="res">Decrease</button>
                <button onClick={resetNum} className="res">Reset</button>
            </div>
        </div>

        
    </div>
  )
}

export default Counter