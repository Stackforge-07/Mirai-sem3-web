import React from 'react'
import './App.css'
import Card from './components/Card'
import User from './components/User'
import jobs from './data'

function App() {

  function click() {
    console.log('Click Done');
  }
  return (
    <div className='parent'>

      {
        jobs.map(function (data) {
          return <Card key ={data.id} img={data.img} company={data.company} time={data.time} role={data.role} salary={data.salary}/>
        })
      }
      <User/>
      <button onClick={click}>About Me</button>
      <input onChange={click} type="text" placeholder='Enter your name'/>
      <input onChange={function (elem) {
        console.log(elem.target.value);
        
      }} type="text" placeholder='Enter your Class'/>

      


    </div>
  )
}

export default App