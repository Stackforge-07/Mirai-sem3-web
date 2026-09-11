import React from 'react'


function content() {
  return (
    //react fragments ye sirf wrap karega 
   //div new element bana dega

   <div style={{display:'flex',justifyContent:'space-around',background:'skyblue', alignItems: 'center'}}>
   
    <>
    <h1>Invest in everything</h1>
    <p>Online platform to invest in stocks mehanga bhi sasta nahi</p>
    </>

    </div>
  )
}

export default content