import jwt from "jsonwebtoken";
import { User } from "../models/userSchema.js";
import { catchAsyncErrors } from "./catchAsyncErrors.js";
import ErrorHandler from "./errorMiddleware.js";

export const isAdminAuthenticated = catchAsyncErrors(async (req, res, next) => {
    const { adminToken } = req.cookies;

    if (!adminToken) {
        return next(new ErrorHandler("Admin Not Authenticated", 401));
    }

    const decoded = jwt.verify(adminToken, process.env.JWT_SECRET_KEY);
    req.user = await User.findById(decoded.id);

    if (!req.user) {
        return next(new ErrorHandler("User Not Found", 404));
    }

    if (req.user.role !== "Admin") {
        return next(new ErrorHandler("Not Authorized", 403));
    }

    next();
});

export const isPatientAuthenticated = catchAsyncErrors(async (req, res, next) => {
    const { patientToken } = req.cookies;

    if (!patientToken) {
        return next(new ErrorHandler("Patient Not Authenticated", 401));
    }

    const decoded = jwt.verify(patientToken, process.env.JWT_SECRET_KEY);
    req.user = await User.findById(decoded.id);

    // ✅ FIX: guard against deleted user before reading .role
    if (!req.user) {
        return next(new ErrorHandler("User Not Found", 404));
    }

    if (req.user.role !== "Patient") {
        return next(new ErrorHandler(`${req.user.role} not authorized for this resource`, 403));
    }

    next();
});