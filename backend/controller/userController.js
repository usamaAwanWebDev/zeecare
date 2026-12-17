import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/errorMiddleware.js";
import { User } from "../models/userSchema.js";
import { generateToken } from "../utils/jwtToken.js";
import { parseDob } from "../utils/userHelpers.js";
import path from "path";
import fs from "fs";

// ─────────────────────────────────────────────────────────────
// PATIENT REGISTER
// ─────────────────────────────────────────────────────────────
export const patientReguster = catchAsyncErrors(async (req, res, next) => {
    const {
        firstName, lastName, email, phone, password,
        gender, dob, nic, role,
    } = req.body;

    if (!firstName || !lastName || !email || !phone || !password ||
        !gender || !dob || !nic || !role) {
        return next(new ErrorHandler("Please fill in the full form", 400));
    }

    const dobDate = parseDob(dob);

    const existing = await User.findOne({ email });
    if (existing) {
        return next(new ErrorHandler("User already registered", 400));
    }

    const user = await User.create({
        firstName, lastName, email, phone, password,
        gender, dob: dobDate, nic, role,
    });

    generateToken(user, "User registered successfully", 200, res);
});

// ─────────────────────────────────────────────────────────────
// LOGIN
// ─────────────────────────────────────────────────────────────
export const login = catchAsyncErrors(async (req, res, next) => {
    const { email, password, confirmPassword, role } = req.body;

    if (!email || !password || !role) {
        return next(new ErrorHandler("Please provide all details", 400));
    }
    if (confirmPassword !== undefined && password !== confirmPassword) {
        return next(new ErrorHandler("Passwords do not match", 400));
    }

    const user = await User.findOne({ email }).select("+password");
    if (!user) {
        return next(new ErrorHandler("Invalid email/password", 400));
    }

    const isPasswordMatched = await user.comparePassword(password);
    if (!isPasswordMatched) {
        return next(new ErrorHandler("Invalid email/password", 400));
    }

    if (role !== user.role) {
        return next(new ErrorHandler("User with this role not found!", 400));
    }

    generateToken(user, "User logged in successfully", 200, res);
});

// ─────────────────────────────────────────────────────────────
// ADD NEW ADMIN
// ─────────────────────────────────────────────────────────────
export const addNewAdmin = catchAsyncErrors(async (req, res, next) => {
    const {
        firstName, lastName, email, phone, password,
        gender, dob, nic,
    } = req.body;

    if (!firstName || !lastName || !email || !phone || !password ||
        !gender || !dob || !nic) {
        return next(new ErrorHandler("Please fill in the full form", 400));
    }

    const dobDate = parseDob(dob);

    const existing = await User.findOne({ email });
    if (existing) {
        return next(new ErrorHandler(`${existing.role} with this email already exists`, 400));
    }

    const admin = await User.create({
        firstName, lastName, email, phone, password,
        gender, dob: dobDate, nic, role: "Admin",
    });

    generateToken(admin, "New admin registered successfully", 200, res);
});

// ─────────────────────────────────────────────────────────────
// GET ALL DOCTORS
// ─────────────────────────────────────────────────────────────
export const getAllDoctors = catchAsyncErrors(async (req, res, next) => {
    const doctors = await User.find({ role: "Doctor" });
    res.status(200).json({ success: true, doctors });
});

// ─────────────────────────────────────────────────────────────
// GET USER DETAILS
// ─────────────────────────────────────────────────────────────
export const getUesrDetails = catchAsyncErrors(async (req, res, next) => {
    res.status(200).json({ success: true, user: req.user });
});

// ─────────────────────────────────────────────────────────────
// LOGOUT
// ─────────────────────────────────────────────────────────────
export const logoutAdmin = catchAsyncErrors(async (req, res, next) => {
    res.status(200)
        .cookie("adminToken", "", {
            httpOnly: true,
            expires: new Date(Date.now()),
            sameSite: "lax",
        })
        .json({ success: true, message: "Admin logged out successfully" });
});

export const logoutPatient = catchAsyncErrors(async (req, res, next) => {
    res.status(200)
        .cookie("patientToken", "", {
            httpOnly: true,
            expires: new Date(Date.now()),
            sameSite: "lax",
        })
        .json({ success: true, message: "Patient logged out successfully" });
});

// ─────────────────────────────────────────────────────────────
// ADD NEW DOCTOR
// ─────────────────────────────────────────────────────────────
export const addnewDoctor = async (req, res) => {
    try {
        if (!req.files || Object.keys(req.files).length === 0) {
            return res.status(400).json({ success: false, message: "Doctor avatar is required" });
        }

        const { docAvatar } = req.files;
        const allowedFormats = ["image/jpg", "image/jpeg", "image/webp", "image/png"];
        if (!allowedFormats.includes(docAvatar.mimetype)) {
            return res.status(400).json({ success: false, message: "File format not supported" });
        }

        const {
            firstName, lastName, email, phone, password,
            gender, dob, nic, doctorDepartment,
        } = req.body;

        if (!firstName || !lastName || !email || !phone || !password ||
            !gender || !dob || !nic || !doctorDepartment) {
            return res.status(400).json({ success: false, message: "Please provide full details" });
        }

        const dobDate = parseDob(dob);

        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(400).json({ success: false, message: `${existing.role} already registered` });
        }

        const fileName = `${Date.now()}-${docAvatar.name}`;
        const uploadDir = path.join(process.cwd(), "uploads");
        const uploadPath = path.join(uploadDir, fileName);

        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }

        await docAvatar.mv(uploadPath);

        const imageUrl = `/uploads/${fileName}`;

        const doctor = await User.create({
            firstName, lastName, email, phone, password,
            gender, dob: dobDate, nic, doctorDepartment, role: "Doctor",
            docAvatar: { public_id: fileName, url: imageUrl },
        });

        res.status(200).json({
            success: true,
            message: "New doctor registered successfully",
            doctor,
        });
    } catch (err) {
        console.log("=== ADD DOCTOR ERROR ===");
        console.log(err);
        console.log(err.stack);
        return res.status(500).json({
            success: false,
            message: err.message,
            stack: err.stack,
        });
    }
};