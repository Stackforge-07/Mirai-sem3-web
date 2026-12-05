import React from 'react'

function Display(props) {
  return (
    <div>
        <h1>Recenet Task</h1>

        {
            props.task.map(function (ele,idx) {
               return <h4 key={idx}>{ele}</h4>
            })
        }
        

    </div>
  )
}

export default Display