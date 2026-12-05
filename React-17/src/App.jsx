import React, { useEffect, useState } from 'react'

function App() {
  const [num, setnum] = useState(0)
  const [num1, setnum1] = useState(0)
  useEffect(function data() {
    console.log('UseEffect');
  },[num1])
  return (
    <>
    <button onClick={()=>{setnum(num+1)}}>Num is : {num}</button>
    <button onClick={()=>{setnum1(num1+1)}}>Num2 is : {num1}</button>
    </>
  )
}

export default App