import { MongoClient } from "mongodb";

const uri = process.env.MONGO_URI;

if (!uri) {
    throw new Error("No MONGO_URI in environment variables");
}

const globalForMongo = globalThis as typeof globalThis & {
    mongoClientPromise?: Promise<MongoClient>;
};

const clientPromise =
    globalForMongo.mongoClientPromise ??
    new MongoClient(uri).connect();

if (process.env.NODE_ENV !== "production") {
    globalForMongo.mongoClientPromise = clientPromise;
}

export default clientPromise;