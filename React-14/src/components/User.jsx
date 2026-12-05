import React from 'react'

function User() {
    const data=[1,2,3,4,5,6,7,8,9]
  return (
    <>
   {
    data.map(function (i) {
        console.log(i);
    })
   }
   </>
  )
}

export default User