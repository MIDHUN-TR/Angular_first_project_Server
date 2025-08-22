const recipes = require('../DataModels/RecipesDataModel')


exports.allrecipes = async(req,res)=>{
    try{
        const recipelist = await recipes.find()
        if(!recipelist){
            res.status(404).json("recipes not found")
        }
        res.status(200).json(recipelist)
    }
    catch(e) {
        console.log(e)
        res.status(400).json(e)
    }
}

exports.recipeDetails = async(req,res) =>{
    try{
        const {id} = req.params
        const recipeData = await recipes.findById(id)
        res.status(200).json(recipeData)

    }
    catch(err){
        console.log(err)
        res.status(500).json(err)
    }
}