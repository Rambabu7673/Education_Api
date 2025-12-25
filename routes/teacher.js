import express from 'express'
import { getTeacherBYId, teacherDeleteById, teacherGetAllData, teacherNew, teacherUpdateData } from '../Controllers/teacher.js';

const router = express.Router();

// Teacher  data are stored
router.post('/add', teacherNew)

// Get all Date
// APi get--"/get"
router.get('/all', teacherGetAllData)

// Get teacher By id 
router.get('/:id', getTeacherBYId)

// Updated teacher by id
router.put('/:id', teacherUpdateData)

// Delete By Id
router.delete('/:id',teacherDeleteById)

export default router;
