import express from "express"
import { home, login, logout, signUp } from "../controllers/auth.controller.js"

const authRouter=express.Router()
authRouter.get("/home",home)
authRouter.post("/signup",signUp)
authRouter.post("/login",login)
authRouter.post("/logout",logout)

export default authRouter