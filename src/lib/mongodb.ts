import "server-only";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
    throw new Error("MONGODB_URI is not configured.");
}

const globalForMongo = globalThis as typeof globalThis & {
    mongoClient?: MongoClient;
};

const client = globalForMongo.mongoClient ?? new MongoClient(uri);

if (process.env.NODE_ENV === "development") {
    globalForMongo.mongoClient = client;
}

export const connectMongoDB = async () => {
    await client.connect();
    return client;
};

export const db = client.db("bloodbond");
export { client };