import mongoose, { Schema } from 'mongoose';

const favouriteSchema = new Schema ({

    userId: {
        type: mongoose.Types.ObjectId,
        require: true,
        index: true
    },
    rcpId: {
        type: mongoose.Types.ObjectId,
        ref: 'Recipe',
        require: true
    }
}, {collection: "favourites"});

favouriteSchema.index(
    { userId: 1, rcpId: 1 },
    { unique: true }
);

const Favourite = mongoose.models.Favourite || mongoose.model("Favourite", favouriteSchema, "favourites")
export default Favourite;