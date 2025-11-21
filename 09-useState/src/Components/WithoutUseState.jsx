import React from 'react'

const WithoutUseState = () => {
    
    let a=10;

    function ChangeA(){
       console.log(a)
       a=20
       console.log(a)
    }


  return (
    <div>
      <h2>Without useState</h2>
      <h3>This is the value of a={a}</h3>
      <button onClick={ChangeA}>Click</button> {/*  Now you think when we click on the button the value of {a} changes but not. We cannot change directly into structure */}
    </div>
  )
  
}

export default WithoutUseState