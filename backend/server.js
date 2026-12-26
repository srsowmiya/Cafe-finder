const express=require('express')
const cors=require('cors')

const app=express()

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json())

app.get('/',(req,res)=>{
    res.send("Welcome to the home page ")
})

app.get('/api/status',(req,res)=>{
    res.status(200).json({status:"ok"})
})

app.listen(3000,()=>{
    console.log("server running on the port 3000")
})