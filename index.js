const express = require("express");

const cors = require('cors');
const app = express();

app.use(cors());

let users= [
   { id:1,name:"aaa",country:"abba",Job:"jjj",favouriteColor:"kaa",image_url:"https://avatar.iran.liara.run/public/1"},

   { id:2,name:"aaa44",country:"23abba",Job:"jjj",favouriteColor:"kaa",image_url:"https://avatar.iran.liara.run/public/2"},

]

app.get("/hello",(req,res)=>{

    res.send("hello world");
})


app.get("/users",(req,res)=>{

    res.json(users);
})

app.listen(3000,()=>{

    console.log("running");
})