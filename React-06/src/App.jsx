// import React, { useState } from 'react'
// import foods from './Foods'
// import Foodcart from './Foodcart'
// function App() {

//   const [carcount,setcarcount]=useState(0)
//   function addtocart() {

//     setcarcount(carcount+1)

//   }

  


//   return (
//    <div>
//     <Foodcart foods={foods} addtocart={addtocart}/>

//    </div>
//   )
// }

// export default App


import { text } from 'express';
import React from 'react'

function click(e) {

  console.log(text);
  console.log(e.target);
}

function App() {
  return (
    <div>
      <button onClick={click}> click me</button>
      <button onClick={click}> Add me</button>


    </div>
  )
}

export default App