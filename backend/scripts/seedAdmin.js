import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { config } from "dotenv";
import { fileURLToPath } from "url";
import path from "path";

// Load config.env relative to this script (scripts/ → ../config/config.env)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
config({ path: path.join(__dirname, "..", "config", "config.env") });

import { User } from "../models/userSchema.js";

const ADMIN = {
    firstName: "Super",
    lastName: "Admin",
    email: "admin@zeecare.com",
    phone: "03001234567",
    nic: "3520212345678",
    dob: new Date(1990, 0, 15), // 15 Jan 1990
    gender: "Male",
    password: "admin123",       // will be hashed by the pre-save hook
    role: "Admin",
};

const run = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            dbName: "myzeecare",
        });
        console.log("✅ Connected to MongoDB");

        const existing = await User.findOne({ email: ADMIN.email });
        if (existing) {
            console.log("⚠️  Admin already exists:", ADMIN.email);
            await mongoose.disconnect();
            process.exit(0);
        }

        // NOTE: do NOT hash the password here — the User schema's
        // pre("save") hook does it automatically. Just pass plaintext.
        const admin = await User.create(ADMIN);

        console.log("🎉 Admin created successfully");
        console.log("───────────────────────────────");
        console.log("Email:    ", ADMIN.email);
        console.log("Password: ", ADMIN.password);
        console.log("───────────────────────────────");
        console.log("Use these on http://localhost:5174/login");

        await mongoose.disconnect();
        process.exit(0);
    } catch (err) {
        console.error("❌ Seed failed:", err.message);
        await mongoose.disconnect();
        process.exit(1);
    }
};

run();