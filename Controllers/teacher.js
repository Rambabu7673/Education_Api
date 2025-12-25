import { Teacher } from "../Models/Teacher.js";

export const teacherNew = async (req, res) => {
  const { name, email, phone, department, exprience, salary } = req.body;
  console.log(req.body);
  if (!name || !email || !phone || !department || !exprience || !salary) {
    return res
      .status(401)
      .json({ message: "All field are required", success: false });
  }
  let user = await Teacher.findOne({ email });
  if (user) {
    return res
      .status(404)
      .json({ message: "User does not exist", success: false });
  }
  user = await Teacher.create({
    name,
    email,
    phone,
    department,
    exprience,
    salary,
  });
  return res
    .status(201)
    .json({ message: "User craate successfully", success: true, user });
};

// Teacher all data Get all

export const teacherGetAllData = async (req, res) => {
  try {
    let user = await Teacher.find();
    if (!user) {
      res.status(404).json({ message: "User not found", success: false });
    }
    return res.status(200).json({
      message: "User get all data are successfully",
      success: true,
      user,
    });
  } catch (error) {
    return res.json({ message: error });
  }
};

// Get  elemetById Teacher id
export const getTeacherBYId = async (req, res) => {
  const id = req.params.id;
  try {
    let user = await Teacher.findById(id);
    if (!user) {
      return res
        .status(404)
        .json({ message: "User not found", success: false });
    }
    return res
      .status(200)
      .json({ message: "User create successfully", success: true, user });
  } catch (error) {
    return res.json({ message: error });
  }
};

// Update Teacher data
export const teacherUpdateData = async (req, res) => {
  const id = req.params.id;
  try {
    let user = await Teacher.findByIdAndUpdate(id, req.body, { new: true });
    if (!user) {
      return res
        .status(402)
        .json({ message: "User not updated", success: false });
    }
    return res
      .status(201)
      .json({ message: "User is updated successfully", success: true, user });
  } catch (error) {
    return res.json({ message: error });
  }
};

// Delete by id

export const teacherDeleteById = async (req, res) => {
  const id = req.params.id;
  try {
    let user = await Teacher.findByIdAndDelete(id);
    if (!user) {
      return res
        .status(404)
        .json({ message: "User Allready deleted", success: false });
    }
    return res
      .status(200)
      .json({ message: "User are deleted successfully", success: true, user });
  } catch (error) {
    return res.json({ message: error });
  }
};
