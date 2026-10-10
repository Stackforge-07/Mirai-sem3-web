import React from 'react'
import { useState } from 'react'

function Foodcart(props) {
    let foods=props.foods
     const [carcount,setcarcount]=useState(0)

      function addtocart() {
    
        setcarcount(carcount+1)
    
      }

      function removecart(){

        if(carcount<=0){
        
        }

       else setcarcount(carcount-1);

      }
  
    // let addtocart=props.addtocart
    
  return (
     <div>

      <h1>{carcount}</h1>
      {
        foods.map((element)=>{
          return(
            <div style={{backgroundColor:'pink'}} key={element.id}>
              <p>{element.id}</p>
              <p>{element.name}</p>
              <p>{element.category}</p>
              <p>{element.price}</p>
              <p>{element.emoji}</p>
              <p>{element.available}</p>
              <img src={element.image} style={{height:'150px', width:'150px'}}/>
              <button disabled={!element.available} onClick={addtocart}>Add to cart</button>
              <button disabled={!element.available} onClick={removecart}>Remove to cart</button>






            </div>
          );
        })

      }
    </div>
  )
}

export default Foodcart