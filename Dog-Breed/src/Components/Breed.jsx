import React, { useEffect, useState } from 'react'

function Breed() {

 
     const [img, setimg] = useState([])
    
        async function fetchdetails() {
            const response=await fetch('https://dog.ceo/api/breeds/list/all')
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
        <h1>ALL Breads</h1>

         {
            img.map(function (ele,idx) {
               
            return (
                <h1 key={idx}>{ele}</h1>
            )
                
            })
        }
       

        
       
        
    </div>

  )
}

export default Breed