import mongoose, { Mongoose } from "mongoose";

const studentShema = new mongoose.Schema({
  name:{type:String,require:true},
  email:{type:String,require:true},
  phone:{type:Number,require:true},
  age:{type:String,require:true},
  className:{type:String,require:true},
  rollName:{type:String,require:true},
  address:{type:String,require:true},
  gender: { type: String, require: true },
  createAt:{type:Date,default:Date.now}
})




export const Name = mongoose.model("studentData", studentShema);