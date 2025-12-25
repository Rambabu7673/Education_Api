import { Course } from "../Models/Course.js";

export const course = async (req, res) => {
  const { course, courseCode, description } = req.body;
  console.log(req.body)
  try {
    if (!course || !courseCode || !description) {
      return res.json({ message: "All field are required", success: false });
    }
    const userCourse = await Course.findOne({ courseCode })
    if(userCourse)

    return res.json({ message: "Course are   already exist...!", success: false});

   const   newCourse = await Course.create({ course, courseCode, description })
     return res.json({ message: "Course are created successfully", success: true,newCourse });
  } catch (error) {
    return res.json({message:error})
  }
    
}
// Get Student course by id

export const getAllStudentCourse = async (req, res) => {
 try {
   const userCourse = await Course.find()
   if (!userCourse) {
     return res.json({message: "Course are not found",success:false})
   } else {
     return res.json({message:"Course are fetched successfully",success:true,userCourse})
   }

 } catch (error) {
  
 }
}

// Get Course By id

export const getCourseById = async (req, res) => {
  const id = req.params.id
  try {
    const courseById = await Course.findById(id);
    if (!courseById) {
      return res.json({ message: "Course are not found", success: false })
    }
    return res.json({message:"Course are fetched",success:true,courseById})
  } catch (error) {
    
  }
}

// Course Update By id

export const courseByUpdate = async (req, res) => {
  const id = req.params.id
  try {
    const course = await Course.findByIdAndUpdate(id,req.body, { new: true })
    if (!course) {
      return res.json({message:"Course detail are not upadted",success:false})
    }
    return res.json({message:"Course detail are updated",success:true,course})
  } catch (error) {
    
  }
}

// Course Deleted by id

export const courseDelete = async (req, res) => {
  const id = req.params.id
  try {
    const courseId = await Course.findByIdAndDelete(id)
    if (!courseId) {
      return res.json({message:"Course detail are already deleted",success:false})
    }
    return res.json({message:"course detail are deleted successfully",success:true,courseId})
  } catch (error) {
    
  }
}

