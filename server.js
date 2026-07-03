//create  server using express
const express=require('express')
//s1-rqeuire the package
const mongoose=require('mongoose')
const cors=require('cors')
const app=express();
const port=3000

//middleware
app.use(cors())
app.use(express.json())

//s2-establish a connecrtion   //  mongodb://localhost:27017/
async function connection(){
   await mongoose.connect('mongodb://localhost:27017/srmdb')
}

//s3-create a schema
let productschema=new mongoose.Schema({
    title:{type:String,required:true},
    price:{type:Number,required:true},
    image:{type:String,required:true}
})

//s4 create a model
let productmodel=mongoose.model('products',productschema)

app.get('/products',async (req,res)=>{
   let allproducts= await productmodel.find()
   res.json(allproducts)
})

app.post('/products',async (req,res)=>{
await productmodel.create(req.body)
res.json({msg:"product saved"})
})

app.get('/product/:id',async (req,res)=>{
let productid=req.params.id
let p=await productmodel.findById('6a4763e9c3336e501e44bb6d')
res.json(p)
})
 
app.delete('/product/:id', async (req, res) => {
   let productid = req.params.id
   await productmodel.findByIdAndDelete(productid)
   res.json({ msg: "product deleted" })
})

app.listen(port,async ()=>{
    console.log(`server is running on ${port}`)
    connection();
    console.log('db connected')

})