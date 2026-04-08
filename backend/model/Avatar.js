// models/Avatar.js
import mongoose from "mongoose";

const avatarSchema = new mongoose.Schema({
  url: { type: String, required: true },
  category: { type: String, enum: ["male", "female"], required: true },
});

const Avatar = mongoose.model("Avatar", avatarSchema);

export default Avatar; 