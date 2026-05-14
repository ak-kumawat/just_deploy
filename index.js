require('dotenv').config()
const express=require(`express`)
const app=express()
const PORT =4000

app.get("/",(req,res)=>{
    res.send("finally server i am building")
})
app.get("/twiter" ,(req,res)=>{
    res.send("ajaydotcom")
})
app.get("/login",(req,res)=>{
   res.send( "<h1>please write the user name and password</h1>")
})

app.listen(process.env.PORT,()=>{
    console.log(`example app are listioning on port ${PORT}`)
})
