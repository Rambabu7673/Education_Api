import mongoose from "mongoose";

const registerSchems = new mongoose.Schema({
   name:{type:String,required:true},
   phone:{type:String,required:true},
   email:{type:String,required:true},
   password:{type:String,required:true},
   createAt:{type:Date,default:Date.now}
})
 

export const User = mongoose.model("userRegister", registerSchems);