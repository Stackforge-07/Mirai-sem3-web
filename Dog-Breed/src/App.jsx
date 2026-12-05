import React from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Home from './Components/Home'
import Breed from './Components/Breed'
import All from './Components/All'


function App() {
 
  return (
    
    <BrowserRouter>
    <div>

    <header>
      <Link to='/'>Home Page</Link>
      <Link to='/breed'>Breed</Link>
      <Link to='/all'>All</Link>


    </header>

    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/breed' element={<Breed/>}/>
      <Route path='/all' element={<All/>}/>

    </Routes>
   
     </div>
    </BrowserRouter>

   
  )
}

export default App