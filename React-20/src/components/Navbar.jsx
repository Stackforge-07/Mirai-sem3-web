import React from 'react'

function Navbar(props) {
  return (
    <div>
        <h1>Theme is {props.theme}</h1>
        <button onClick={()=>{props.settheme('Light')}}>Click Me</button>

    </div>
  )
}

export default Navbar