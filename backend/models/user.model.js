import mongoose from "mongoose";

const userSchema=new mongoose.Schema({
    firstName:{
        type:String,
        required:true
    },
    userName:{
        type:String,
        required:true,
        unique:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,

    },
    profileImage:{
        type:String,
        required:false
    }
},{timestamps:true})

const userModel=mongoose.model("userModel",userSchema)

export default userModel