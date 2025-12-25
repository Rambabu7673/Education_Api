import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  course: { type: String, require: true },
  courseCode: { type: String, require: true },
  description: { type: String, require: true },
  createAt:{type:Date,default:Date.now}
});

export const Course = mongoose.model('course', courseSchema);
