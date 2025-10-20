import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { initDB } from "./database/db.js";
import authRoutes from "./routes/authRoutes.js";
import photoRoutes from "./routes/photoRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// No need for static folder since we're using Cloudinary
// app.use("/uploads", express.static(join(__dirname, "uploads")));

// Routes
app.use("/auth", authRoutes);
app.use("/photos", photoRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  await initDB();
});
