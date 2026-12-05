import React from 'react'
import '../App.css'
function Card(props) {
  return (
    <div className='Card'>
        <img src={props.img} alt='Loading..'/>
        <h1>{props.company}</h1>
        <p><span>{props.time} {props.role}</span></p>
        <h3>{props.salary}</h3>
        <button>Apply Now</button>

    </div>
  )
}

export default Card