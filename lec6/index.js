// Building a http // creating own http server

const express = require('express');
const { parse } = require('path');
const app = express();
app.use(express.json());
let resquestCount = 0;
// app.get('/sum', (req, res) => {
//     resquestCount++;
//     console.log(`Request count: ${resquestCount}`);
//     const a = req.query.a;
//     const b = req.query.b;
//     const sum = parseInt(a) + parseInt(b);
//     res.json({
//         result: sum
//     })
// });
function requestIncreaser(req, res, next) {
    resquestCount++;
    console.log(`Request count: ${resquestCount}`);
    next(); // Call the next middleware or route handler
    
}
function realSumHandler(req, res) {
    const a = req.query.a;
    const b = req.query.b;
    const sum = parseInt(a) + parseInt(b);
    res.json({
        result: sum
    });
}
app.get('/sum', requestIncreaser, realSumHandler);
app.get('/multiply', (req, res) => {
    resquestCount++;
    console.log(`Request count: ${resquestCount}`);
    const a = req.query.a;
    const b = req.query.b;
    const multi = parseInt(a) * parseInt(b);
    res.json({
        result: multi
    })
});
app.get('/divide', (req, res) => {
    const a = req.query.a;
    const b = req.query.b;
    res.json({
        ans: parseInt(a) / parseInt(b)
    })
});

app.listen(3000, () => {    
    console.log('Server is running on port 3000');
}); // listen on port 3000