const mongoose = require('mongoose');


const connectDB = async ()=>{
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/bloodbank");
        console.log("MongoDB Connect Successfully...");
        
    }catch(error){
        console.log("MongoDB Connection failed: ", error.message);
        process.exit(1);
        
    }
}



module.exports = connectDB