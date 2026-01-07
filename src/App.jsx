import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './components/Card'
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

const App = () => {
  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)

  const getData= async()=>{
    const response= await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=14`)
    console.log(response)
    setUserData(response.data)
  }

  useEffect(function(){
    getData()
  },[index])

  let printUserData=<h3 className='text-gray-500 absolute top-1/2 left-1/2 -translate-x-1/2'>Loading.....</h3>

  if(userData.length>0){
    printUserData=userData.map(function(elem,idx){
      return <div key={idx}>
        <Card elem={elem}/>
        
      </div>
    })
  }

  return (
    
    <div className='bg-black h-screen p-7 overflow-auto text-white'>
     
      
      <div className='flex h-[82%] p-2 flex-wrap gap-2'>
        {printUserData}
      </div>

      <div className='flex items-center justify-center p-4 gap-6  '  >
        
        <button onClick={()=>{
          if(index>1){
          setIndex(index-1)
          setUserData([])
          }

        }} className='bg-amber-400 text-black rounded px-4 py-2 font-semibold cursor-pointer active:scale-95'>Prev</button>
        <h3>Page {index}</h3>

        <button onClick={()=>{
          setUserData([])
          setIndex(index+1)

        }} className='bg-amber-400 text-black rounded px-4 py-2 font-semibold cursor-pointer active:scale-95'>next</button>
      </div>

       
    </div>
    
  )
}

export default App