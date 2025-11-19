import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import authRouter from './routes/auth.js'
import departmentRouter from './routes/department.js'
import employeeRouter from './routes/employee.js'
import salaryRouter from './routes/salary.js'
import settingRouter from './routes/setting.js'
import leaveRouter from './routes/leave.js'
// import photoRouter from './routes/photoRoutes.js';
// import attendanceRoutes from './routes/attendance.js'

import connectToDatabase from './db/db.js'
import path from 'path'

dotenv.config()
connectToDatabase()
const app = express()

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}))



const PORT = process.env.PORT || 5000;
const __dirname = process.cwd();
// recommended: serve only uploads folder at /uploads
app.use('/uploads', express.static(path.join(__dirname, 'public', 'uploads')));
// (Optional) keep the public root too if you want
app.use("/public", express.static(path.join(__dirname, "public")));


app.use('/api/auth', authRouter)
app.use('/api/department', departmentRouter)
app.use('/api/employee', employeeRouter)
app.use('/api/salary', salaryRouter)
app.use('/api/setting', settingRouter)
app.use('/api/leave', leaveRouter)
// app.use('/api/photo', photoRouter)

// app.use("/api/photo", attendanceRoutes);








// app.listen(process.env.PORT, ()=> {
//     console.log(`Server is running on port ${process.env.PORT}`)
// })
app.listen(PORT, ()=> {
    console.log(`Server is running on port ${process.env.PORT}`)
})
