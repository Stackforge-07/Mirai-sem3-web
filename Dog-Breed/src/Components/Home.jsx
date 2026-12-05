import React, { useEffect, useState} from 'react'


function Home() {
   const [img, setimg] = useState([])

    async function fetchdetails() {
        const response=await fetch('https://dog.ceo/api/breeds/image/random')
        const data=await response.json();
        setimg([data]);
        console.log(data);
    }
    useEffect(function () {
        fetchdetails();

    },[])
  return (
    <div>
        <h1>This is Home Page</h1>
        <img 
        src={img[0]?.message}
        alt="This is Image" />

    </div>
  )
}

export default Home