const jwt = require('jsonwebtoken')


const jwtmiddle = (req,res,next)=>{
    try{
        const token = req.headers.authorization.split(" ")[1]
    try{
        const verifyData = jwt.verify(token,process.env.SECRETKEY)
        req.payload = {userId:verifyData.userId}
        next()
    }
    catch(err){
        console.log(err)
        res.status(406).json(err)
    }
    }
    catch(err){
        res.status(500).json(err)
    }
    
}




module.exports=jwtmiddle