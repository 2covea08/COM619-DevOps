import mongoose, { Schema } from "mongoose";

const commentSchema = new Schema ({

    commentId: {
        type: Number,
        required: true,
        unique: true
    },
    userId: {
        type: Number,
        required: true
    },
    rcpId: {
        type: Number,
        required: true
    },
    comment: {
        type: String,
        required: true,
        trim: true
    }
}, {collection: "comments", timestamps: true});

const Comment = mongoose.models.Comment || mongoose.model("Comment", commentSchema, "comments");
export default Comment;
