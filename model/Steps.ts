import mongoose, { Schema } from "mongoose";

const stepSchema = new Schema ({

    entryId: {
        type: Number,
        require: true,
        unique: true
    },
    rcpId: {
        type: Number,
        reqire: true
    },
    rcpStepId: {
        type: Number,
        require: true
    },
    step: {
        type: String,
        require: true,
        trim: true
    }
}, {collection: "steps"});

const Step = mongoose.models.Step || mongoose.model("Step", stepSchema, "steps");
export default Step;