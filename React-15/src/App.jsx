// import React, { useState } from 'react'

// function App() {
//   const [a, seta] = useState(20)
//   const [name, setname] = useState('Yash')
//   const [user, setuser] = useState([10,20,30])

//   function changeA() {
//     seta(30)
//     setname('Raj')
//     setuser([10,20,30,40])
   
    
    
//   }
//   return (
//     <div>
//       {/* <h1>Value {a} {name} {user}</h1>
//       <button onClick={changeA}>Click Me</button> */}

//     </div>
//   )
// }

// export default App

// import React, { useState } from 'react'

// function App() {
//   const [num, setnum] = useState(10)
  //setnum is async function 
  //setnum(num) abhi re-render nahi hoga bcz state change nahi hua hai

  


//   return (
//     <div>
//       <h1>Value of num is {num}</h1>
//       <button onClick={()=>setnum(num+1)}>Increase </button>
//       <button onClick={()=>setnum(num-1)}>Decrease </button>
//       <button onClick={()=>setnum(num+5)}>Jump BY 5</button>


//     </div>
//   )
// }

// export default App

import React, { useState } from 'react'

function App() {
  const [num, setnum] = useState({user:'Yash',age:20})
  function change(){
    const newnum={...num}
    newnum.user='Raj'
    newnum.age=21
    // num.user='raj'
    // num.age=21
    // setnum(num) //taken not as new object although data is same
    console.log(num);
    
  }
  return (
    <div>
      <h1>{num.user}</h1>
      <h2>{num.age}</h2>
      <button onClick={change}>Click Me</button>

    </div>
  )
}

export default App