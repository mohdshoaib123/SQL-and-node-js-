const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express=require('express');
const app=express();
const path=require("path");
const methodOverride=require("method-override");

app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,'/views'));
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'delta_app',
  password:"shoyab9555"
});
let getRandomUser=()=> {
  return [
     faker.string.uuid(),
     faker.internet.username(),
     faker.internet.email(),
     faker.internet.password(), 
  ]};
// let q="INSERT INTO user(id,name,email,password) VALUES?";
// let data=[];
// for(let i=1;i<=100;i++){
//   data.push(getRandomUser());
// }
// // //inserting data
// // let users=[["12334","shoyabk","ask@gmail.com","12344khan"],
// // ["1234","shoyabkhan","shoaibk@gmail.com","12345khan"]
// // ];


app.get("/",(req,res)=>{
  let q=`SELECT count(*) FROM user`
  
try {
connection.query(q,(err,result)=>{
  if(err) throw new Error("occur some error")
  let count=result[0]["count(*)"];
  res.render("home.ejs",{count})
});
}
catch (err){
  console.log(err.message);
  res.send("some error occur in db")
}
})
// connection.end();
app.get("/user",(req,res)=>{
  let q=`SELECT * FROM user`;
  try {
connection.query(q,(err,users)=>{
  if(err) throw new Error("occur some error")
    
 res.render("showuser.ejs",{users});
 
});
}
catch (err){
  console.log(err.message);
  res.send("some error occur in db")
  
}
  
})
app.get("/user/:id/edit",(req,res)=>{
  let {id}=req.params;
  let q=`SELECT * FROM user WHERE id='${id}'`
    try {
connection.query(q,(err,result)=>{
  if(err) throw new Error("occur some error")
    // console.log(result);
  let user=result[0];
 res.render("edit.ejs",{user})
 
});
}
catch (err){
  console.log(err.message);
  res.send("some error occur in db") 
}
})
app.patch("/user/:id",(req,res)=>{
  let {id}=req.params;
  let{name:newName,password:formPass}=req.body;
  let q=`SELECT * FROM user WHERE id='${id}'`
    try {
connection.query(q,(err,result)=>{
  if(err) throw new Error("occur some error")
     let user=result[0];
    if(formPass!=user.password)
      { res.send("wrong pass");}
    else{
      let q2=` UPDATE user SET name='${newName}' WHERE id='${id}'  `
        try {
connection.query(q2,(err,result)=>{
  if(err) throw new Error("occur some error")
  res.redirect("/user")
});
}
 catch (err){
  console.log(err.message);
  res.send("some error occur in db") 
}}
})}
catch (err){
  console.log(err.message);
  res.send("some error occur in db") 
}

})
const PORT=3000;
app.listen(PORT,()=>{
  console.log(`server is listening on port${PORT}`)
})
