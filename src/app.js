import cors from "cors";
import express from "express";
import dotenv from "dotenv";
import fileRoutes from "./routes/file.routes.js";
import path from "path";

dotenv.config();

const app = express();
// app.use(express.json());

app.use(cors());
app.use(cors({
    origin: "http://localhost:5173", // your React app URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
app.use("/", fileRoutes);

export default app;
