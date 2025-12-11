import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import studentRoutes from "./routes/studentRoutes.js";
// import path from "path";
// import { fileURLToPath } from "url";

dotenv.config();

const app = express();
app.use(express.json())
app.use(express.static("public"));

app.use("/api/stdlist",studentRoutes);
connectDB();

const PORT=process.env.PORT
app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`)
})

