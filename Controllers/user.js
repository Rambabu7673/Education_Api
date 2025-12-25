import { User } from "../Models/User.js";
import bcrypt from "bcryptjs";
import { json } from "express";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  const { name, phone, email, password } = req.body;

  if (!name || !phone || !email || !password)
    res.json({ message: "All form are required", success: false });
  let user = await User.findOne({ email });
  if (user)
    return res.json({ message: "User already register ", success: false });
  const hashPassword = await bcrypt.hash(password, 10);
  user = await User.create({ name, email, phone, password: hashPassword });
  res.status(201).json({ message: "User register is successfully", user });
};

// Login User

export const userLogin = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.json({
      message: "User and password are required",
      success: false,
    });
  }
  let user = await User.findOne({ email });
  if (!user) {
    return res.json({ message: "User not found", success: false });
  }
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.json({ message: "Invalid password", success: false });
  }

  // JWT Token Genrate  Login par
  const token = jwt.sign(
    {
      userId: user._id,
      email: user.email,
    },
    process.env.JWT,
    { expiresIn: "1d" }
  );

  try {
    return res.json({ message: `Welcome ${user.name}`,token,success:true});
  } catch (error) {
    
  }
};
