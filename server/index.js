import express from "express";
import cors from "cors";
import fileUpload from "express-fileupload";

// Routes
import authRoutes from "./routes/authRoutes.js";
import issueRoutes from "./routes/issueRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";
import onboardingRoutes from "./routes/onboardingRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import paymentRoute from "./routes/paymentRoute.js";
import checkinRoutes from "./routes/checkinRoute.js";

const app = express();
app.use(express.json());
app.use(cors({
       origin: "http://localhost:5173", // your React app
    credentials: true, // allow cookies & auth headers
})); 
app.use(fileUpload({ useTempFiles: true, limits: { fileSize: 50 * 1024 * 1024 } }));

// Routes
app.use("/auth", authRoutes);
app.use("/api/issues", issueRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/onboarding", onboardingRoutes);
app.use("/api/user", userRoutes);
app.use("/api/payments", paymentRoute);
app.use("/api/checkin", checkinRoutes);

app.get("/home", (_req, res) => res.json({ message: "Welcome to Qalakar" }));

app.listen(8000, () => console.log("🚀 Server running on http://localhost:8000"));
