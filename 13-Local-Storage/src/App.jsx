import React from 'react'

const App = () => {
  //Store data in local storage in the form of key value pair\
  localStorage.setItem('user','Shivam')

  //Retriving the data from the local storage
  const user=localStorage.getItem('user')
  console.log(user)

  // how to save data into array or object
  const obj={
    username:'Shashank',
    age:21,
    city:'Bulandshahr'
  }
  localStorage.setItem('obj',JSON.stringify(obj))

  //how to retrive them
    const obj1=JSON.parse(localStorage.getItem('obj'))
    console.log(obj1)

  //how to remove data
  localStorage.removeItem('user')

  
  return (
    <div>App</div>
  )
}

export default App