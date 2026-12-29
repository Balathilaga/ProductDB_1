import mongoose from "mongoose";
const productSchema = new mongoose.Schema({
    productName:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
     brand:{
        type:String,
        required:true
    },
     quantity:{
        type:Number,
        required:true
    },
     isStock:{
        type:Boolean,
        required:true
    }
});
const product = mongoose.model("product",productSchema)
export default product;
