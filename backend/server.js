import { config } from "dotenv";
config({ path: "./config/config.env" });

import app from "./app.js";
import { dbConnection } from "./database/dbConnection.js";
import { v2 as cloudinary } from "cloudinary";

// ✅ FIX: proper cloudinary import
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

const PORT = process.env.PORT || 4000;

// Connect to DB first, then start server
const start = async () => {
    await dbConnection();
    app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
};

start();