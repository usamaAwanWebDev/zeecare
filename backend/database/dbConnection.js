import mongoose from "mongoose";

export const dbConnection = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            dbName: "myzeecare",
        });
        console.log("✅ Connected to DB");
    } catch (err) {
        console.error(`❌ Error connecting to DB: ${err.message}`);
        process.exit(1);
    }
};