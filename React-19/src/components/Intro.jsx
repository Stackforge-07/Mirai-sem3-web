import React from 'react'
import { Link, Outlet } from 'react-router-dom'
function Intro() {
  return (
    <div>
         <h1>Intro Page</h1>
     <Link to='/intro/men'>Men</Link>
    <Link to='/intro/women'>Women</Link>
      <Outlet />


    </div>
  )
}

export default Intro