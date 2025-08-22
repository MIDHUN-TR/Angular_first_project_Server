const savedRecipe = require("../DataModels/SavedRecipes");

exports.SaveRecipe = async (req, res) => {
  try {
    const { userId } = req.payload;
    // console.log(userId)
    console.log(req.payload)
    const { recipeId, name, cuisine, image } = req.body;
    const existingRecipe = await savedRecipe.findOne({
      userId: userId,
      recipeId,
    });
    if (existingRecipe) {
      res.status(404).json("Recipe Already Existing");
    } else {
      const newRecipe = new savedRecipe({
        name,
        cuisine,
        image,
        userId: userId,
        recipeId: recipeId,
      });
      await newRecipe.save();
      res.status(200).json(newRecipe);
    }
  } catch (e) {
    console.log(e);
    res.status(500).json({ message: e.message });
  }
};

exports.savedRecipeList = async (req, res) => {
  try {
    const { userId } = req.payload;
    const savedRecipeList = await savedRecipe.find({ userId });
    res.status(200).json(savedRecipeList);
  } catch (e) {
    console.log(e);
    res.status(500).json({ message: e.message });
  }
};

exports.removeSavedItem = async (req, res) => {
  try {
    const { rid } = req.params;
    const removeSavedRecipe = await savedRecipe.findByIdAndDelete(rid);
    res.status(200).json(removeSavedRecipe);
  } catch (e) {
    console.log(e);
    res.status(500).json({ message: e.message });
  }
};
