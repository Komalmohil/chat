import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  codename: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  country: String,
  iam: String,
  lookingFor: String,
  city: String,
  dob: Date,
}, { timestamps: true });

export default mongoose.model("User", userSchema);
