import React from 'react'


// const App=()=>{
//   return(
//     <div>
//       <h1>Lorem ipsum dolor sit.</h1>
//     </div>
//   )
// }

import Users from './Users'
import Adminpanel from './Adminpanel';
import Loginform from './Loginform';
import Card from './Card';

console.log(Users);
// console.log(Card);

const rishav={
  fname:"Rishav raj",
  age:20,
  state:"UP"
}

const UsersData=Users.filter((ele)=>{
  if(ele.experience<=2) return true;

  else return false;

})

// key humesa unique id lega to id same hua to error ayega//
 

// export default function App(){
//   return(
//     <div>
//       {/* <h1>HIIIIII</h1>
//       <h2>{rishav.fname}</h2>
//       <h2>{rishav.state}</h2>
//       <h2>{Users[0].name}</h2> */}
//       {
//         UsersData.map((elem)=>{
//           return (
//             <div style={{backgroundColor:'pink', justifyContent:'center'}} key={elem.id}>
              
//               <h1>{elem.name}</h1>
//                <img src={elem.image} alt={elem.name} width="150" />
            
//               <h2>{elem.role}</h2>
//               <h2>{elem.location}</h2>
//               <h2>{elem.experience}</h2>
             

//             </div>
//           )
//         })
//       }
//     </div>
//   )
// }

// export default App;




//data transmitt through props
// function App() {
 
//    let content;
//    const islogged=false;
//    if(islogged){
//     content=<Adminpanel/>
//    }

//    else {
//     content=<Loginform/>
//    }
//     return (
//      <div>{content}</div>

//   )
// }


//kisi component ka attribute props hai
//agar parent yani app.jsx ka data uske children jaise card.jsx ko pass kar sakte hai as a props
//parent component se children component ko data pass as a props karte hai
function App() {
  let fname='yshraj';
  return (
    <>
    <h1>My name is{fname}</h1>
    <Card fname={fname}/>
    </>
    
  )
}



export default App