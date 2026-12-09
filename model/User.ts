import mongoose, { Schema } from "mongoose"

const userSchema = new Schema ({
    userId: {
        type: mongoose.Types.ObjectId,
        required: true,
        index: true
    },
    image: {
            url: {
                type: String,
                default: "https://res.cloudinary.com/djyx33xj/image/upload/c_auto,h_474,w_474/137420f5b9c39bc911e472f5d20f053e_aek4d2.jpg"
            },
            publicId: {
                type: String,
                default: ""
            }
        },
    bio: {
        type: String,
        trim: true,
        default: "",
        maxlength: 200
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
}, {collection: "preferences", timestamp: true})

const User = mongoose.models.User || mongoose.model("User", userSchema, "preferences");
export default User;