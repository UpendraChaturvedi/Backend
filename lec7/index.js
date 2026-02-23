// In this we will se authetication :jwt
const express=require('express');
const app=express();
app.use(express.json());
const users=[];
function geneerateToken(){
    let options=['a','b','c','d','e','f','g','h','i','j','k','l','m',
    'n','o','p','q','r','s','t','u','v','w','x','y','z','1','2','3',
    '4','5','6','7','8','9','0'];
    let token = "";
    for (let i = 0; i < 32; i++) {
      token += options[Math.floor(Math.random() * options.length)];
    }
    return token;
}

app.post('/signup',function (req,res){
    const username=req.body.username;
    const password=req.body.password;
    if (username.length < 5) {
      res.json({
        message: "username should be atleast 5 characters long",
      });
    }
    if (users.find((user) => user.username === username)) {
      res.json({
        message: "You are signed up"
      });
    }
    users.push({
      username: username,
      password: password,
    });
    res.json({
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
            break;
            
        }
    }
    if(founduser){
        const token=geneerateToken();
        founduser.token=token;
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
  const founduser=null;
  for(let i=0;i<users.length;i++){
      if(users[i].token===token){
          founduser=users[i];
          break;
      }
  }
  if(founduser){
      res.json({
          message:"you are signed in",
          user:founduser,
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
