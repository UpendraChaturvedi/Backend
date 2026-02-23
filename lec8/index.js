const express = require("express");
const jwt = require("jsonwebtoken");
const app = express();
app.use(express.json());
const users = [];
const JWT_SECRET = "randomupendra123";
app.post("/signup", function (req, res) {
  const username = req.body.username;
  const password = req.body.password;
  users.push({
    username: username,
    password: password,
  });
  res.json({
    message: "you are signed up",
  });
});
app.post("/signin", function (req, res) {
  const username = req.body.username;
  const password = req.body.password;
  let founduser = null;
  for (let i = 0; i < users.length; i++) {
    if (users[i].username === username && users[i].password === password) {
      founduser = users[i];
      break;
    }
  }
  if (founduser) {
    const token = jwt.sign({ username: username }, JWT_SECRET);
    res.json({
      message: "you are signed in successfully",
      token: token,
    });
  } else {
    res.status(403).json({
      message: "username or password is incorrect",
    });
  }
});
function auth(req, res, next) {
  const token = req.headers.token;
  const decoded = jwt.verify(token, JWT_SECRET);
  if (decoded.username) {
    next();
  } else {
    res.status(403).json({
      message: "you are not authorized",
    });
  }
}
app.get("/me", auth, function (req, res) {
  // const token= req.headers.token;
  // const decoded=jwt.verify(token,JWT_SECRET);
  // if(decoded.username){
  let founduser = null;
  for (let i = 0; i < users.length; i++) {
    if (users[i].username === decoded.username) {
      founduser = users[i];
      break;
    }
  }
  if (founduser) {
    res.json({
      message: "you are viewing your profile",
      user: founduser,
    });
  }
});
app.listen(3000);
