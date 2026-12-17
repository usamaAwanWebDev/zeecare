import ErrorHandler from "../middlewares/errorMiddleware.js";

/**
 * Parse a "DD/MM/YYYY" string into a JS Date.
 * Throws ErrorHandler(400) if the date is malformed or invalid.
 */
export const parseDob = (dob) => {
    if (typeof dob !== "string" || !dob.includes("/")) {
        throw new ErrorHandler("Date of Birth must be in DD/MM/YYYY format", 400);
    }

    const parts = dob.split("/");
    if (parts.length !== 3) {
        throw new ErrorHandler("Date of Birth must be in DD/MM/YYYY format", 400);
    }

    const [day, month, year] = parts.map(Number);
    const dobDate = new Date(year, month - 1, day);

    if (
        Number.isNaN(dobDate.getTime()) ||
        dobDate.getDate() !== day ||
        dobDate.getMonth() !== month - 1 ||
        dobDate.getFullYear() !== year
    ) {
        throw new ErrorHandler("Invalid date of birth!", 400);
    }

    return dobDate;
};