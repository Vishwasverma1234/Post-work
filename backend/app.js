import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";

const app = express();

// allow all origins during development to prevent CORS issues
app.use(cors());
// express does CORS preflight automatically when using cors(),
// but if you need an explicit route use a wildcard pattern:
// app.options('/*', cors());

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

export default app;
