import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js";
import authRouter from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors"
 dotenv.config()

const app=express();
let port=process.env.PORT || 3000
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin:"http://127.0.0.1:3001",
    Credential:true
}))
app.use("/api",authRouter)

app.listen(port,(req,res)=>{
    connectDB()
    console.log(`port is running at ${port}`)
})