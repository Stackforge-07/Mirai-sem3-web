import React from 'react'


//return hamesa single element karega 
function Navbar() {

  const app='mera naaame'
  return (
    <div>
     

      <ul style={{display:'flex',justifyContent:'space-around',background:'pink'}}>
        <li>Home</li>
        <li>About</li>
        <li>services</li>
        <li>Feedback</li>
      </ul>
    </div>
  )
}

export default Navbar