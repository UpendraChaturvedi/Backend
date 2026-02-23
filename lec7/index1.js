// In this we will se authetication :jwt
const express=require('express');
const jwt=require('jsonwebtoken');
const JWT_SECRET="randomupendra123";
const app=express();
app.use(express.json());
const users=[];


app.post('/signup',function (req,res){
    const username=req.body.username;
    const password=req.body.password;
    if (username.length < 5) {
      res.json({
        message: "username should be atleast 5 characters long",
      });
    }
    if (users.find((user) => user.username === username)) {
      return res.json({
        message: "You are signed up"
      });
    }
    users.push({
      username: username,
      password: password,
    });
    return res.json({
        message:"you are signed up successfully",
    })
    console.log(users);
    return;
});
app.post('/signin',function (req,res){
    const username=req.body.username;
    const password=req.body.password;
    let founduser=null;
    for(let i=0;i<users.length;i++){
        if(users[i].username===username && users[i].password===password){
            founduser=users[i];
            
        }
    }
    if(founduser){
        const token=jwt.sign({
            username:username,
        },JWT_SECRET);

        res.json({
            message:"you are signed in successfully",
            token:token
        })
    }
    else{
        res.status(403).json({
            message:"username or password is incorrect",
        })
    }
    console.log(users);
    return;
})
app.get('/me',function (req,res){
  const token=req.headers.token;
  const decoded=jwt.verify(token,JWT_SECRET);//{}
  const username=decoded.username;
  let founduser=null;
  for(let i=0;i<users.length;i++){
      if (users[i].username === username) {
          founduser=users[i];
       
      }
  }
  if(founduser){
      res.json({
          message:"you are signed in",
          user:founduser.username,
          password:founduser.password
      })
  }
  else{
      res.json({
        token:"Token is not valid",
      })
  }
})
app.listen(3000);
