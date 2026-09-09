// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )


 import React from 'react'
 import ReactDOM from 'react-dom/client'


 const heading=React.createElement(
  'h1',
  {
    id:'title',
  },

  "vikas heading banega"
  
 );

 const name=<h1>Kyaaa baat hai</h1>
 const container = React.createElement("div", { id: "container" }, [
  heading,
 name
  
]);




    const root=ReactDOM.createRoot(document.getElementById('root'))
    // const heading=React.createElement('h1',{},'react is running')
    root.render(container)
   