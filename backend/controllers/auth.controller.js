import generateToken from "../config/token.js"
import generateToekn from "../config/token.js"
import userModel from "../models/user.model.js"
import bcrypt from "bcrypt"


export const home=(req,res)=>{
    res.send("hello ")
}
 export const signUp=async(req,res)=>{
    try {
       const {firstName,lastName,email,password,userName}=req.body
       let existingUser=await userModel.findOne({email})
       if(!firstName || !lastName || !email || !password || !userName){
        return res.json({message:"send all the detail"})
       }
       if(existingUser){
        return res.json({message:"user already exist"})
       }

       const hashedPassword=await bcrypt.hash(password,10)

       const newUser=await userModel.create({
        firstName,
        lastName,
        email,
        password:hashedPassword,
        userName
       })

       console.log(newUser);
       let token;
       try {
        token=generateToken(newUser._id)
       } catch (error) {
        return res.status(500).json({ message: "Token generation failed" });
       }
       res.cookie("token",token,{
        httpOnly:true,
        secure:process.env.NODE_ENVIRONMENT=="production",
        maxAge:7*24*60*60*1000
       })


       return res.json({
         firstName,
        lastName,
        email,
        userName
       })
    } catch (error) {
        return res.status(500).json({message:error.message})
    }
 }

 export const login=async(req,res)=>{
    try {
        const {email,password}=req.body
        let existUser=await userModel.findOne({email})
        if(!existUser){
            return res.status(401).json({message:"user does no exist, please signup"})
        }
        let match=await bcrypt.compare(password,existUser.password)
        if(!match){
            return res.status(401).json({message:"incorrect password"})
        
        }
        let token;
        try {
            token=generateToekn(existUser._id)

        } catch (error) {
            return res.json({message:"token generation faled"})
        }
        res.cookie("token",token,{
            httpOnly:true,
            secure:process.env.NODE_ENVIRONMENT=="production",
            maxAge:7*24*60*60*1000
        })
        res.status(200).json({existUser:{
            userName:existUser.userName
        }})
    } catch (error) {
        return res.json({message:error})
    }
 }

 export const logout=async(req,res)=>{
    try {
        res.clearCookie("token")
        return res.json({message:"logged out"})
    } catch (error) {
        return res.json({message:error})
    }
 }