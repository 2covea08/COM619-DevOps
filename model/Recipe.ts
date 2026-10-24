import mongoose, { Schema } from "mongoose";

const recipeSchema = new Schema({

    rcpId: {
        type: Number,
        required: true,
        unique: true
    },
    userId: {
        type: Number,
        required: true
    },
    rcpName: {
        type: String,
        required: true,
        trim: true
    },
    rcpDesc: {
        type: String,
        trim: true
    },
    vegetarian: {
        type: Boolean,
        default: false
    },
    vegan: {
        type: Boolean,
        default: false
    },
    halal: {
        type: Boolean,
        default: false
    },
    glutenFree: {
        type: Boolean,
        default: false
    },
    dairyFree: {
        type: Boolean,
        default: false
    },
    prepTime: {
        type: Number,
        default: 0
    },
    cookTime: {
        type: Number,
        default: 0
    },
    servings: {
        type: Number,
        min: 1,
        default: 1
    },
    allergens: {
        type: String,
        trim: true
    },
    likes: {
        type: Number,
        default: 0,
        min: 0
    },
    ingredients: {
        type: String,
        required: true,
        trim: true
    }
}, {collection: "recipes", timestamps: true});

const Recipe = mongoose.models.Recipe || mongoose.model("Recipe", recipeSchema, "recipes");
export default Recipe;
