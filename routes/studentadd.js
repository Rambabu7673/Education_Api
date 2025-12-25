import express from "express";
import {
  allStudent,
  deleteStudentId,
  getStudentById,
  studentData,
  studentUpdate,
} from "../Controllers/name.js";

const router = express.Router();

// Add all student biodata
router.post("/add", studentData);

router.get("/all", allStudent);

// Get student By Id

router.get("/:id", getStudentById);

// Update student by id
router.put("/:id", studentUpdate);

// Delete the StudentById
router.delete("/:id", deleteStudentId);
export default router;
