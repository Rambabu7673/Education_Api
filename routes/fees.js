import express from 'express';
import mongoose from 'mongoose';
import { studentFeesAdd } from '../Controllers/fees.js';

const router = express.Router()


// Post fees new add

router.post('/fees', studentFeesAdd)


export default router;