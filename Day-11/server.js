// const server=require('./src/app')
// const dotenv=require('.dotenv')
// dotenv.config();
// const PORT=process.env.PORT||3000


// server.listen(PORT,(error)=>{
//     console.log(`server is running at ${PORT}`);
// })

const express=require('express')
const bcrypt=require('bcrypt')
const app=express()
const port=3500
app.get('/',async(req,res)=>{

    //Hashing password
    const password='Yash@123'
    const hashpassword=await bcrypt.hash(password,10);
    console.log(password,hashpassword);

    //comparing password
    const ismatch=await bcrypt.compare('yash@123',hashpassword)
    res.send('data stored')
    

    
})


app.listen(port,()=>{
    console.log(`server is live at ${port}`);
})