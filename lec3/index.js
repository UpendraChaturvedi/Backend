// this about middleware
//  ride1 code

const express = require("express");
const app = express();
app.listen(3000);
app.use(express.json());
function isEnoughMiddleware(req,res,next){
    const age = req.query.age;
    if(age>=14){
        next();
    }
    else{
        res.json({
            msg: "You are not old enough to ride this ride"
        });
    }
}
app.use(isEnoughMiddleware);
app.get('/ride1',isEnoughMiddleware,(req,res)=>{
    res.json({
        msg: "You can ride the ride1"
    })

})