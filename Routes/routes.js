const express = require('express')
const recipecontroller = require('../Controllers/recipeController')
const user  =require('../Controllers/userController')
const savedRecipeController = require('../Controllers/SavedRecipeController')
const jwtmiddle = require('../Middlewares/jwtmiddleware')
const downloadController = require('../Controllers/downloadController')


const router  =express.Router()


// for recipes
router.get('/allrecipes',recipecontroller.allrecipes)
router.get("/recipedetails/:id",jwtmiddle,recipecontroller.recipeDetails)
router.post("/savedrecipe",jwtmiddle,savedRecipeController.SaveRecipe)
router.get('/savedrecipeList',jwtmiddle,savedRecipeController.savedRecipeList)
router.delete('/removesavedList/:rid',jwtmiddle,savedRecipeController.removeSavedItem)
router.get('/adddownload/:rid',jwtmiddle,downloadController.addDownload)
router.get('/getdownloadCount/:rid',jwtmiddle,downloadController.getDownloadCounts)






//for users

router.post('/userreg',user.reguser)
router.post('/logUser',user.logUser)
router.patch('/upadateProfile',jwtmiddle,user.updateProfile)





module.exports= router