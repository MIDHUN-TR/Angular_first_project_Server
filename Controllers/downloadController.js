const downloads = require('../DataModels/download')

exports.addDownload = async(req,res)=>{
    try{
        const {rid} = req.params
        const existingDownload = await downloads.findOne({recipeId:rid})
        if(existingDownload){
             existingDownload.count +=1
             await existingDownload.save()
             res.status(200).json(existingDownload)
        }
        else{
            const newDownload = new downloads({recipeId:rid,count:1})
            await newDownload.save()
            res.status(200).json(newDownload)
        }
    }
    catch(e){
        res.status(500).json({message:e.message})
    }
}


exports.getDownloadCounts = async(req,res) =>{
    try{
        const {rid} = req.params
        const existingDownload = await downloads.findOne({recipeId:rid})
        res.status(200).json(existingDownload)
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
}