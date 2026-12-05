import React, { useEffect, useState } from 'react'
import './App.css'
function App() {

  const [data, setdata] = useState([])
  const [pages, setpages] = useState(1)
   async function fetching() {
        const response=await fetch(`https://picsum.photos/v2/list?page=${pages}&limit=15`)
        const image=await response.json();
        setdata(image)
        console.log(image);
        
    }
   useEffect(()=>{
    fetching();
   },[pages]);
  
  return (
    <div className='img'>
    {
      data.map((imgs)=>{
       return (
        <>
        <h1>{imgs.author}</h1>
        <img 
        key={imgs.id}
        src={imgs.download_url}
        alt='Image'
        />
        </>
       )

       
      })
    }
    <button onClick={()=>{setpages(Math.max(1,pages-1))}}>Prev</button>
    <h1>{pages}</h1>
    <button onClick={()=>{setpages(pages+1)}}>Next</button>

    
    </div>
  )
}

export default App 