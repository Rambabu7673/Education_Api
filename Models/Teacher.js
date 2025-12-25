import mongoose from "mongoose";

const techerSchema = new mongoose.Schema({
  name:{type:String,require:true},
  email:{type:String,require:true},
  phone:{type:String,require:true},
  department:{type:String,require:true},
  exprience :{type:String,require:true},
  salary:{type:String,require:true},
  createAt:{type:Date,default:Date.now}
})


export const Teacher=mongoose.model("TeacherData",techerSchema)
