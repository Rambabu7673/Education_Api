import { Name } from "../Models/Name.js";

export const studentData = async (req, res) => {
 try {
  const { name, email, phone, age, className, rollName, address, gender } =
    req.body;
  console.log(req.body);

  if (
    !name ||
    !email ||
    !phone ||
    !age ||
    !className ||
    !rollName ||
    !address ||
    !gender
  ) {
    res.json({ message: "All field are required", success: false });
  }
  
  let student = await Name.create({
    name,
    email,
    phone,
    age,
    className,
    rollName,
    address,
    gender,
  });
  return res.json({
    message: "Student are data field successfully ",
    success: true,
    student,
  });

 } catch (error) {
  
 }
}

// Get all student

export const allStudent = async (req, res) => {
  let user = await Name.find();
  if (!user) {
    return res.json({ message: "User not found", success: false });
  } else {
    return res.json({
      message: "Student data are fatched",
      success: true,
      user
    });
  }
}

// Get  student by id id se check karna

export const  getStudentById = async (req, res) => {
  const id = req.params.id;
  try {
   let studentId = await Name.findById(id);
    if(!studentId)
      return res.json({ message: "User is not found", success: false })
     return res.json({
       message: "Student are fetched successfully",
       success: true,
       studentId
     });
  } catch (error) {
   res.json({message:error})
  }

}

// Update Student data

export const studentUpdate = async (req, res) => {
  const id = req.params.id;
  try {
    let updateStudent = await Name.findByIdAndUpdate(id, req.body, { new: true })
    if (!updateStudent)
      return res
        .status(404)
        .json({ message: "Student are not updated", success: false });
    return res
      .status(201)
      .json({
        message: "Student data are updated",
        success: true,
        updateStudent,
      });
  } catch (error) {
  return res.status(401).json({ message: error });
  }
}

// Delete student Id and BioData

export const deleteStudentId = async (req, res) => {
  
  const id = req.params.id;
  
  try {
    let studentId = await Name.findByIdAndDelete(id)
    
    if (!studentId) {
      return res.status(401).json({message:"Student are not Exist",success:false})
    }
    return res.status(200).json({message:"Student hasbeen deleted",success:true})
  } catch (error) {
    
  }

}


