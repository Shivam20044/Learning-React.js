import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {
  //useState
  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)

  //data Fetching using axios
  const getData=async()=>{
    const response=await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=14`);
    setUserData(response.data)
    // console.log(userData)
  }
   
  //useEffect
  useEffect(function(){
    getData()
  },[index])

  //image Rendering
  let printUserData=<h3 className='text-gray-400 text-2xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading......</h3>

  if(userData.length>0){
    printUserData=userData.map(function(elem,idx){
      return <div key={idx}>
        <a href={elem.url} target='_blank'>
        <div className='h-40 w-44 overflow-hidden bg-white rounded-xl'>
        <img className='h-full w-full object-fit-cover' src={elem.download_url} alt="" />
      </div>
      <h2 className='font-bold '>{elem.author}</h2>
        </a>
      </div>
    })
  }

  //main display
  return (
    <div className='bg-black overflow-auto h-screen p-4 text-white'>
      {/* <button onClick={getData} className='bg-green-600 active:scale-95 px-5 py-2 rounded text-white mb-3'>get data</button> */}
      {/* <h1 className='flex text-6xl fixed bg-red-600'>{index}</h1> */}
      <div className='flex flex-wrap gap-4 h-[82%] ml-10'>
        {printUserData}
      </div>
      <div className='flex justify-center gap-6 items-center p-4'>
        <button onClick={()=>{
          if(index>1){
            setUserData([])
            setIndex(index-1)
          }
        }} className='bg-amber-400 active:scale-95 text-black rounded px-4 py-2 font-semibold'>Prev</button>
        <h4>Page {index}</h4>
        <button onClick={()=>{
          setUserData([])
          setIndex(index+1)
        }} className='bg-amber-400 active:scale-95 text-black rounded px-4 py-2 font-semibold'>Next</button>
      </div>
    </div>
  )
}

export default App