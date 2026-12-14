import mongoose, { Schema } from "mongoose";

const stepSchema = new Schema ({

    rcpId: {
        type: mongoose.Types.ObjectId,
        ref: "Recipe",  
        require: true
    },
    stepNum: {
        type: Number,
        require: true
    },
    instruction: {
        type: String,
        require: true,
        trim: true
    }
}, {collection: "steps"});

const Step = mongoose.models.Step || mongoose.model("Step", stepSchema, "steps");
export default Step;