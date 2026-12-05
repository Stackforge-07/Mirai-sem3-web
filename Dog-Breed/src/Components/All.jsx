import React, { useEffect, useState } from 'react'

function All() {

     const [img, setimg] = useState([])
        
            async function fetchdetails() {
                const [breed, setbreed] = useState(second)
                const response=await fetch(`https://dog.ceo/api/breed/${breed}/images/random/6 `);
                const bredimage=await fetch(`https://dog.ceo/api/breed/${breed}/list')`)
                const data=await response.json();
                setimg(Object.keys(data.message));
                console.log(data);
            }
            useEffect(function () {
                fetchdetails();
                console.log(img);
                
        
            },[])
    
  return (
    <div>

    </div>
  )
}

export default All