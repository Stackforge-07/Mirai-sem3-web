import React from 'react'

function Card(props) {
    
  console.log(props);

  return (
    <div>
        {props.fname}
    </div>
  )
}

export default Card