import mongoose from "mongoose";
const connectDb = async()=>{
    try{
       await mongoose.connect("mongodb://localhost:27017/productDB");
    } catch(err){
        console.log("Database connection Failure",err.message);
    }

}
export default connectDb