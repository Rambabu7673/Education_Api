import mongoose, { Mongoose } from "mongoose";

const feesSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'student', require: true },
  amount: { type: Number, require: true },
  date: { type: String, require: true },
  status: { type: String, enum: ["Paid", "Unpaid"], default: "Unpaid" },
  paidDate: { type: String },
  createAt:{type:Date,default:Date.now}
  
})



export const Fees= mongoose.model("studentFees",feesSchema)