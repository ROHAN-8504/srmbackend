//create  server using express
const express=require('express')
const products=require('./products')
const cors=require('cors')
const app=express();
const port=3000

//middleware
app.use(cors())

app.get('/products',(req,res)=>{
    res.json(products)
})
app.listen(port,()=>{
    console.log(`server is running on ${port}`)
})