import express from "express";
import cors from "cors";
import { config } from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js"

config();
connectDB()

const app = express();
app.use(cors())
app.use(express.json())


//routes
app.use("/api/auth", authRoutes)
app.use("/api/tasks", taskRoutes)
// app.use("/api/items", itemRoutes)


const PORT = process.env.PORT || 9000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
}
)