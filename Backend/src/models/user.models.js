const mongoose=require("mongoose")

const userSchema=new mongoose.Schema({
    username:{
        type:String,
        unique:[true,"this username is already exists."],
        required:[true,"username is required."]
    },
    email:{
        type:String,
        unique:[true,"this email is already exists."],
        required:[true,"email is required."]
    },
    password:{
        type:String,
        required:[true,"Password is required."],
        select:false
    }
})

const userModel=mongoose.model("users",userSchema)

module.exports=userModel