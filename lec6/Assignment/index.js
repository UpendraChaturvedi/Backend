// 1.Write a backend server in node.js that returns sum end point
// 2.write a html file that hts backend server
const express = require('express');
const app = express();
app.use(express.json());
app.post('/sum',(req,res)=>{
    const a=parseInt(req.body.a);
    const b = parseInt(req.body.b);
    res.json({
        answer:a+b
    })
});
app.listen(3000);