import React from 'react'
import image from '../assets/image.png'
function Card(props) {
    // console.log(props);
  return (
    <div className='Card'>
        <h1>{props.databeja}</h1>
        <h2>{props.age}</h2>
        <p>Lorem ipsum dolor sit amet.</p>
         <img src={image} alt="Profile" />

       
    </div>
  )
}

export default Card