import { config } from "dotenv";
import express from 'express';
import mongoose from 'mongoose';
import userRegister from './routes/user.js'
import studentRouter from './routes/studentadd.js'
import teacherRouter from './routes/teacher.js'
import studentFeesRouter from './routes/fees.js'
import studentCourseRouter from './routes/course.js'
 


// Education APIs
config({path:".env"})

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.get('/', (req, res) => {
  res.json({message:"This Home Route "})
})
// User Register 
app.use('/api/user', userRegister)

// Add student  biodata ---use method

app.use('/api/student/', studentRouter)


// Add teacher Deatial
app.use('/api/teacher/user',teacherRouter)

// Student fees add
app.use('/api/student/fees', studentFeesRouter)

// Student course 
app.use('/api/student/course',studentCourseRouter)

mongoose.connect(process.env.MONGO_URL, {
  dbName:"API_Testing_User"
}
  
).then(()=>console.log("MongoDb is connected...!")).catch((err)=>console.log(err))

const port = process.env.PORT;
app.listen(port, () => console.log(`Server is Runing on port=${port}`))


