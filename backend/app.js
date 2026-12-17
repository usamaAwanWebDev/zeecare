import express from "express";
import { config } from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import fileUpload from "express-fileupload";
import path from "path";
import { dbConnection } from "./database/dbConnection.js";
import messageRouter from "./routers/messageRouter.js";
import { errorMiddleWare } from "./middlewares/errorMiddleware.js";
import userRouter from "./routers/userRouter.js";
import appointmentRouter from "./routers/appointmentRouter.js";

const app = express();
config({ path: "./config/config.env" });

// ─── CORS ────────────────────────────────────────────────────
const allowedOrigins = [process.env.FRONTEND_URL, process.env.DASHBOARD_URL]
    .filter(Boolean);

app.use(
    cors({
        origin: allowedOrigins,
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true,
    })
);

// ─── Body / cookie / file parsers ────────────────────────────
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
    fileUpload({
        useTempFiles: true,
        tempFileDir: path.join(process.cwd(), "temp"),
    })
);

// ─── Static uploads ──────────────────────────────────────────
app.use("/uploads", express.static("uploads"));

// ─── Routes ──────────────────────────────────────────────────
app.use("/api/v1/message", messageRouter);
app.use("/api/v1/user", userRouter);
app.use("/api/v1/appointment", appointmentRouter);

// ─── Health check ────────────────────────────────────────────
app.get("/", (req, res) => {
    res.send("Zee Care API is running 🚀");
});

// ─── Error middleware (MUST be last) ─────────────────────────
app.use(errorMiddleWare);

export default app;