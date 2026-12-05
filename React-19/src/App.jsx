import React from 'react'
import { Routes,Route, Link } from 'react-router-dom'
import Home from './components/Home'
import Intro from './components/Intro'
import About from './components/About'
import './App.css'
import Men from './components/Men'
import Women from './components/Women'

function App() {
  return (
    <div>

     <header>
      <Link to='/'>Home</Link>
      <Link to='/about'>About</Link>
      <Link to='/intro'>Intro</Link>
     

      
     </header>
    <Routes>
      <Route path='/' element={<Home/>}/>

      <Route path='/intro' element={<Intro/>}/>
      <Route path='*' element={<Intro/>}/>

        <Route path="/intro" element={<Intro />}>
          <Route path="men" element={<Men />} />
          <Route path="women" element={<Women />} />
        </Route>



    </Routes>
    </div>
  )
}

export default App