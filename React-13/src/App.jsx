import React from 'react'
import Card from './components/Card'
import Navbar from './components/Navbar'
import './App.css'

function App() {
  const name="Yash"
  const age=19
  return (
    <div className='parent'>
    <Card databeja='Yash' age={20}/>
    <Card databeja='Raj' age={21}/>
    </div>
  )
}

export default App
