const isauth=(req,res,next)=>{
    console.log('Two step verified');
    //condn
    console.log('Middleware -2 ');
    res.cookie('Muhmmad','Gautam')
    res.cookie('count',5)

   
    next();
   
}
module.exports={isauth};