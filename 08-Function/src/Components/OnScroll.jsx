import React from 'react'

const OnScroll = () => {
  return (
    <div onWheel={(elem)=>{
        if(elem.deltaY>0){
            console.log("Sedda scrolling")
        }else{
            console.log("ulta scrolling")
        }
    }}>
        <div className="page1"></div>
    <div className="page2"></div>
    <div className="page3"></div>
    </div>
    
  )
}

export default OnScroll