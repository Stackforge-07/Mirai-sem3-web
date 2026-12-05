import React from 'react'
import Service from './components/service'
import Help from './components/help'
import Abt from './components/abt'
import Home from './components/home'
import { BrowserRouter as Router, Routes, Route,Link } from 'react-router'
import { BrowserRouter } from 'react-router'
import "./App.css";
function App() {
  return (

     //tigger hone pe kya hoga ye header me 
    //trigger hone pe uska content kya hoga ye routes me

   <BrowserRouter>
  
   <header>

  
   <Link to="/">Home</Link>
   
   <Link to="/Service">Service</Link>
   
   <Link to="/Help">Help</Link>
  
   <Link to="/Abt">About</Link>
  
    </header>

   
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/Service" element={<Service/>}/>
      <Route path="/Help" element={<Help/>}/>
      <Route path="/Abt" element={<Abt/>}/>
    </Routes> 

  


   </BrowserRouter>
  )
}

export default App