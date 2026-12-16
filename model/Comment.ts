import mongoose, { Schema } from "mongoose";

const commentSchema = new Schema ({

    userId: {
        type: mongoose.Types.ObjectId,
        required: true
    },
    userName: {
        type: String,
        required: true
    },
    rcpId: {
        type: mongoose.Types.ObjectId,
        ref: 'Recipe',
        required: true,
        index: true
    },
    comment: {
        type: String,
        required: true,
        trim: true,
        maxlength: 1000
    }
}, {collection: "comments", timestamps: true});

const Comment = mongoose.models.Comment || mongoose.model("Comment", commentSchema, "comments");
export default Comment;