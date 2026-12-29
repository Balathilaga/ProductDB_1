import express from "express"
import connectDb from "./config/db.js"
import product from "./models/productModels.js"

const app = express()

connectDb()
app.use(express.json())

app.post('/products',async(req,res,next)=>{
    try{
        const Product =await product.create(req.body);
        res.status(201).json(Product);
    }catch(error){
        console.log('server not connected',error.message)
        
    }
})

app.listen(5000,()=>{
    console.log("server running on the port")
})
