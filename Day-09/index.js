const express=require("express")
const app=express();

const port=3000

app.get('/',(req,res)=>{
    res.send("chalaaaa dekhaaa")

});

app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).send("Something went wrong!");
});

app.listen(port,()=>{
   console.log("server chalaaa");
   
});