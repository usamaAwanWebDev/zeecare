import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import { Message } from "../models/messageSchema.js";
import ErrorHandler from "../middlewares/errorMiddleware.js";

export const sendMessage = catchAsyncErrors(async (req, res, next) => {
    const { firstName, lastName, email, phone, message } = req.body;

    if (!firstName || !lastName || !email || !phone || !message) {
        // ✅ FIX: status code added
        return next(new ErrorHandler("Please fill in the full form", 400));
    }

    await Message.create({ firstName, lastName, email, phone, message });

    res.status(200).json({
        success: true,
        message: "Message sent successfully",
    });
});

export const getAllMessage = catchAsyncErrors(async (req, res, next) => {
    const messages = await Message.find().sort({ createdAt: -1 });

    res.status(200).json({
        success: true,
        messages,
    });
});