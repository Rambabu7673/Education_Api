import jwt from "jsonwebtoken";
import { User } from "../Models/User";

export const isAuthencated = async (req, res, next) => {
  const token = req.header("Auth");
  if (!token) {
    res.json({ message: "Login first" });
  }
  const decode = jwt.verify(token, process.env.JWT);
  const id = decode.userId;
  let user = await User.findById(id);
  if (!user) {
    return res.json({ message: "User not found" });
  }
  req.user = user;
  next();
};
