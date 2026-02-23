// creating own http server

const express = require('express');
const app = express();
app.use(express.json());
app.get('/multi', (req, res) => {
    const a = req.query.a;
    const b = req.query.b;
    const multi = a*b;
    res.json({
        result: multi
    })
});
app.listen(3000, () => {    
    console.log('Server is running on port 3000');
}  ); // listen on port 3000