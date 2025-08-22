const mongoose = require('mongoose')
const users = require('../DataModels/userModel')
const jwt = require('jsonwebtoken')

exports.reguser = async (req, res) => {
    try {
        const { username, email, password } = req.body
        const existingUser = await users.findOne({ email })
        if (existingUser) {
            res.status(400).json("User Already Existing")

        }
        const newUser = new users({ username, email, password,profile:"",userType:"user" })
        await newUser.save()
        res.status(200).json({ newUser })
    }
    catch (err) {
        console.log(err)
        res.status(400).json(err)
    }

}


exports.logUser = async (req, res) => {
    try {
        const { email, password } = req.body
        const existingUser = await users.findOne({ email })
        if (existingUser) {
            const token = jwt.sign({ userId: existingUser._id }, process.env.SECRETKEY)
            res.status(200).json({ token, username: existingUser.username ,
                profile:existingUser.profile,userType:existingUser.userType
            })
            
        }

        res.status(400).json("Invalid email or password")
    }
    catch (err) {
        console.log(err)
        res.status(500).json(err)

    }
}

exports.updateProfile = async(req,res)=>{
    try{
        const {profile} = req.body
        const {userId} = req.payload
        const userObj = await users.findOne({userId:userId})
        userObj.profile =profile
        await userObj.save()
        
    }
    catch(err){
        console.log(err)
        res.status(500).json({message:err.message})
    }
}