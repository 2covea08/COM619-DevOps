import mongoose, { Schema } from "mongoose"
import { DEFAULT_IMAGE_URL } from "@/lib/defaultImage";

const userSchema = new Schema ({
    userId: {
        type: mongoose.Types.ObjectId,
        required: true,
        index: true
    },
    image: {
            url: {
                type: String,
                default: DEFAULT_IMAGE_URL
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
}, { collection: "preferences", timestamps: true })

const User = mongoose.models.User || mongoose.model("User", userSchema, "preferences");
export default User;