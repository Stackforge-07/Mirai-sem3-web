import React from 'react'
import Cart from './Cart'
import './App.css'
import Footer from './Footer'
import './Cart.css'

//jo last me chalega uska color ayega
//agar component ni hai to tag ki tarah use ni karenge
//component ko custom tag ki tarah use karenge like h1 p
//element ko variable ki tarah use karnege
//element ko log karenge ya {isme dal ke}print kara denge

console.log(Footer);


function App() {
  return (
    <div>
      <Cart/>
      
     {Footer}

      <h1>Nmaste mitroo</h1>
    </div>
  )
}

export default App