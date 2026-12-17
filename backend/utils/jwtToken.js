export const generateToken = (user, message, statusCode, res) => {
    const token = user.generateJsonWebToken();

    const cookieName =
        user.role === "Admin"
            ? "adminToken"
            : user.role === "Patient"
            ? "patientToken"
            : "doctorToken";

    res.status(statusCode)
        .cookie(cookieName, token, {
            expires: new Date(
                Date.now() + process.env.COOKIE_EXPIRES * 24 * 60 * 60 * 1000
            ),
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
        })
        .json({
            success: true,
            message,
            user,
            token,
        });
};

export default generateToken;