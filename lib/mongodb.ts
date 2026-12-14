import mongoose from 'mongoose';

const MONGO_URI = process.env.MONGO_URI as string;

if (!MONGO_URI){
    throw new Error("No MONGO_URI in env")
}
async function dbConnect(){
    if(mongoose.connection.readyState !== 1){
        try {
            await mongoose.connect(MONGO_URI);
            console.log("Database connected")
        } catch(error) {
            console.log(error)
            throw error
        }
    } else {
        console.log("Database already connected")
    }
}

export default dbConnect;