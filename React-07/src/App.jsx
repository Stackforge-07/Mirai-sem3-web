import React, { useState } from 'react'

function App() {
  const [text,settext]=useState('Namaste')
  const [age,setage]=useState(0)

  //settext function hai state variable ko change karne ke liye

  function handlechange(e) {
    settext(e.target.value) //is se text change hoga input me 
    // console.log(e);
    
  }

  function incage(e) {
    setage(age=>age+1);
    
  }
  return (
    <div>
      <input value={text} onChange={handlechange} />
      <button onClick={incage}>Tap to increase age</button>
      <input value={age}/>

      

    </div>
  )
}

export default App