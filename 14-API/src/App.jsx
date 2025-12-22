import React, { useState } from 'react'
import axios from 'axios'

const App = () => {

  async function dataApi(){ //this is the fetch method of api calling, by using async we use await by which "await pauses the code until the data actually arrives from the server", if we didn't use the await we get promise which means data is not loaded successfully
    const responce=await fetch('https://jsonplaceholder.typicode.com/todos/1')
    console.log(responce)

    const data =await responce.json() //this json() also asyncronus so we use await
    console.log(data)

  } 

  //api calling using axios // but first we have to use install the axios using terminal, we use "npm i axios"
  const getData= async ()=>{
    const responce=await axios.get('https://jsonplaceholder.typicode.com/todos')
    console.log(responce)
    console.log(responce.data)

    //we also destructing the data 
    const {data}=await axios.get('https://jsonplaceholder.typicode.com/todos')

    console.log(data)


  }

  const [data, setdata] = useState([])

  //try to fetch the images api
  const imgData= async ()=>{
    const response=await axios.get('https://picsum.photos/v2/list')
    console.log(response.data) //give us array of 30 object
    setdata(response.data)
  }

  return (
    <div>
      <h1>Api calling using fetch</h1>
      <button onClick={dataApi}>Get Data</button>
      <h1>Api calling using axios</h1>
      <button onClick={getData}>Get data</button>
      <h1>Fetch Image data</h1>
      <button onClick={imgData}>Get data</button>
      <div>
        {data.map(function(elem,idx){
          return <h3>Hello, {elem.author} {idx+1}</h3>
        })}
      </div>
    </div>
  )
}

export default App