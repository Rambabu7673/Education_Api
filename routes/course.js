import express from 'express'
import mongoose from 'mongoose'
import { course, courseByUpdate, courseDelete, getAllStudentCourse, getCourseById } from '../Controllers/course.js'

const router = express.Router();

router.post('/course', course);

// Get All course detail
router.get('/all', getAllStudentCourse)

// Get course by id 
router.get('/:id', getCourseById)
// Course updated by id
router.put('/:id',courseByUpdate)

// Course detail are deleted by id 
router.delete('/:id',courseDelete)


export default router;
