import mongoose from "mongoose";

async function connetDB(){
try{
    await mongoose.connect("mongodb://127.0.0.1:27017/dnnnnn")
    console.log("MongoDB connected sucessfully");

} catch(err){
    console.log("mongoDb connection failed")
}
}

export default connetDB;