import mongoose, { Schema } from "mongoose"

const userSchema = new Schema ({
    userId: {
        type: mongoose.Types.ObjectId,
        required: true,
        index: true
    },
    pImage: {
        type: String,
        trim: true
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