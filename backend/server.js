// Required Modules
const express = require("express")
const env = require("dotenv").config()
const path = require("path")
const cookieParser = require("cookie-parser")
const connection = require("./utilities/connection")
const cors = require("cors")

// Required Routes
const userRoute = require("./routes/auth.route")
const taskRoute = require("./routes/task.route")

// Server Instance
const app = express()

//MiddleWares
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended: false}))

// Cors Setup
app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'UPDATE', 'DELETE'],
    credentials: true
}))

// Multer Setup
app.use('/uploads', express.static(path.join(__dirname, "uploads")))

// Routes 
app.use("/auth", userRoute)
app.use("/task", taskRoute)

// Start Server
app.listen(3000, _=> console.log("server running"))
