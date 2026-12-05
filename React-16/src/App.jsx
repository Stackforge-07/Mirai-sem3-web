// import React, { useState } from 'react'

// function App() {
//   function submit(e) {
//     e.preventDefault();
//     settitle('');
   
//   }

//   const [title, settitle] = useState('')
  
//   return (
//     <div>
//       <form onSubmit={(e)=>{
//         submit(e)
//       }}>
//       <input 
//       type="text" 
//       placeholder='Enter Your Name'
//       value={title}
//       onChange={(e)=>{
//         settitle(e.target.value);
//       }}
//       />
//       <button>Submit</button>
//       </form>
//     </div>
//   )
// }

// export default App


// import React, { useState } from 'react'
// import Display from './components/Display';


// function App() {

//   const [title, settitle] = useState('')
//   const [heading, setheading] = useState('')
//   const [data, setdata] = useState([])

//   function submitted(e) {
//   e.preventDefault();
//   settitle(''); 
//   setheading('');

//   const arr=[...data]
//   arr.push(e.target.heading.value)
//   arr.push(e.target.title.value)
//   setdata(arr);
//   console.log(e.target.title.value);
//   console.log(e.target.heading.value);

  
  

  
// }

//   return (
//     <div>

//       <form className='adddetails' onSubmit={(e)=>{
//         submitted(e);
//       }}>

//         <input type="text"
//         placeholder='Enter The Heading'
//         value={heading}
//         name='heading'
//         onChange={(e)=>{
//           setheading(e.target.value)
//         }}
//         />
//         <input type="text" 
//         placeholder='Enter Description' 
//         value={title}
//         name='title'
//         onChange={(e)=>{
//           settitle(e.target.value)
//         }}
//         />
//         <button type='submit'>Add to Note</button>

//       </form>
//       <Display task={data}/>
      
     

//     </div>
//   )
// }

// export default App


import React from 'react'
import axios from 'axios'

function App() {
  async function getdata() {
    const response=await axios.get('https://picsum.photos/v2/list')
    console.log(response.data);
    
    
  }
  return (
    <div>
      <button onClick={getdata}>Dabaoge to data aayega</button>
    </div>
  )
}

export default App