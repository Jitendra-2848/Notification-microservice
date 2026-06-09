import express from "express";



const app = express();

app.get("/",(req,res)=>{
    res.send("Hello i am running");
})

app.get("/running",(req,res)=>{
    res.send("Hello i am seeking in kafka");
})

const PORT = process.env.PORT || 8000;
app.listen(PORT,()=>{
    console.log("Hello i am running on Port " + PORT);
})