import mongoose from "mongoose";

export default async function connectDB() {
    mongoose.connect(process.env.MONGO_URI, {
        serverSelectionTimeoutMS: 15000,
        timeoutMS: 10000
    })
    .then(() => console.log(`Connected to MongoDB: ${process.env.MONGO_URI}`))
    .catch((e) => {
        console.error(`Failed to connect to MongoDB: ${e.message}`);
        process.exit(1);
    });
}