import express from "express";
import http from "http";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./Routes/auth.js";
import connectionRoutes from "./Routes/connection.js";
import { createSocket } from "./Socket/socket.js"; 
import cookieParser from "cookie-parser";
dotenv.config();
console.log("Loaded env:", !!process.env.email, !!process.env.pass);

const PORT = process.env.PORT || 5000;

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));


app.use(cookieParser());

app.use(express.json());
app.use("/", authRoutes);
app.use("/", connectionRoutes);
const server = http.createServer(app);
const io = createSocket(server); 

mongoose.connect(process.env.MONGO_URI)
  .then(() => server.listen(PORT, () => console.log(`Server running on port ${PORT}`)))
  .catch(err => console.error(err));

  