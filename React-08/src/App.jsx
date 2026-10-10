import './App.css';
import React,{useEffect, useState} from 'react'
import Productslist from './Productslist';

let i=0;
// console.log(i);

function App() {
const [count,setcount]=useState(0);
const [num,setnum]=useState(0);
const [products,setproducts]=useState([]);

 

//useeffect hook each render pe chalega dependencies decide karegi kitni bar chalega
  // useEffect(() => {
  //   console.log("count batayenge");
    // console.log(i);

  // }, [count])

  //   useEffect(() => { //execute each render
  //   console.log("sab batayenge");
  // },)

  //   useEffect(() => { //execute only one time
  //   console.log("num batayenge");
  // }, [num,count])

  //   // console.log(i);


   useEffect(() => { //execute only one time
    
    async function APICALL() {
      console.log("Data is coming");
      const datas= await fetch(`https://dummyjson.com/products`)
      let data=await datas.json()
      console.log(data);
      setproducts(data.products);

      
    }
    APICALL();
  }, [])


  return (
    <div>
      <h1>num is: {num}</h1>
      <h1>count is :{count}</h1>
      <button onClick={()=>setcount(count+1)}>click count</button>
      <button onClick={()=>setnum(num+1)}>click num</button>
      <Productslist products={products}></Productslist>

    </div>
  )
}

export default App