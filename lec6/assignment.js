const express = require('express');
const app = express();
app.use(express.json());

function logger(req,res,next){
    console.log("Method is"+req.method);
    console.log("Url is" + req.url);
    console.log(new Date())
    next()
}
app.use(logger)
app.post("/sum",(req,res)=>{
    const a = parseInt(req.body.a);
    const b = parseInt(req.body.b);
    const sum = a + b;
    res.json({
        "sum":sum
    })
});
app.listen(3000);