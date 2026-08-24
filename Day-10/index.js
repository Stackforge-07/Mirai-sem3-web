const express=require('express');
const app=express();
const port=3500;
const {isauth}=require('./auth')
const  cookie=require()
//Universal hai chalegaaa
app.use((req,res,next)=>{
    console.log('Middleware -1');
    next();
    
})

app.get('/',(req,res)=>{
    res.send('Server is bhaga bhaga ')
})

app.get('/dashboard',isauth,(req,res)=>{
    res.send('Dashboard Verified')
})


app.listen(port,(req,res)=>{
    console.log(`server is running at ${port}`);
    
})