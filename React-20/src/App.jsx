import React, { useState } from 'react'
import { Routes,Route, Link } from 'react-router-dom'
import Navbar from './components/Navbar'

function App() {
  const [theme, settheme] = useState('Dark')
  return (
    <div>
      <h1>{theme}</h1>
      <Navbar theme={theme} settheme={settheme}>
        <h1>This is {theme}</h1>
        <p>Lorem ipsum dolor sit amet.</p>

      </Navbar>


    </div>
  )
}

export default App