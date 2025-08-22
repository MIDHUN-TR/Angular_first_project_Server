const mongoose  = require('mongoose')


const UserSchema =new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    profile:{
        type:String
    },
    userType:{
        type:String,
        required:true
    }
})

const users = mongoose.model("users",UserSchema)
module.exports = users