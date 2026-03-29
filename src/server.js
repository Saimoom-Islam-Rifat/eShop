import express from "express";
import "dotenv/config";
import { connectDB } from "./database/connection.js";
import authRoutes from "./presentation/routes/authRoutes.js";

const app = express();

app.use(express.json());

connectDB();

app.use("/api", authRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
