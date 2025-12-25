import express from 'express'
import { register, userLogin } from '../Controllers/user.js';

const router = express.Router();

// User register
// @api= /register
router.post('/register', register)
router.post('/login',userLogin)

export default router