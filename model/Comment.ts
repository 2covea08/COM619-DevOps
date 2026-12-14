import mongoose, { Schema } from "mongoose";

const commentSchema = new Schema ({

    userId: {
        type: mongoose.Types.ObjectId,
        required: true
    },
    rcpId: {
        type: mongoose.Types.ObjectId,
        ref: 'Recipe',
    },
    commentId: {
        type: Number,
        required: true,
        unique: true
    },
    comment: {
        type: String,
        required: true,
        trim: true
    }
}, {collection: "comments", timestamps: true});

const Comment = mongoose.models.Comment || mongoose.model("Comment", commentSchema, "comments");
export default Comment;
