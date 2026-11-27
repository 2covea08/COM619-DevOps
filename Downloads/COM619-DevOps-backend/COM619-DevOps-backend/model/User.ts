import mongoose, { Schema } from "mongoose"

const userSchema = new Schema ({
    userId: {
        type: Number,
        required: true,
        unique: true
    },
    fName: {
        type: String,
        required: true,
        trim: true
    },
    sName: {
        type: String,
        required: true,
        trim: true
    },
    dispName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    pword: {
        type: String,
        required: true
    },
    bio: {
        type: String,
        trim: true,
        default: ""
    },
    darkMode: {
        type: Boolean,
        default: false
    },
    units: {
        type: Boolean,
        default: false
    },
    admin: {
        type: Boolean,
        default: false
    }
}, {collection: "users", timestamp: true})

const User = mongoose.models.User || mongoose.model("User", userSchema, "users");
export default User;