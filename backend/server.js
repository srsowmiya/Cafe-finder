const express=require('express')

const app=express()

app.use(express.json())

app.get('/',(req,res)=>{
    res.send("Welcome to the home page ")
})

app.listen(3000,()=>{
    console.log("server running on the port 3000")
})