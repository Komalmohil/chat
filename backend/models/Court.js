import mongoose from "mongoose";

const courtSchema = new mongoose.Schema({
  courtName: { type: String, required: true },
  location: { type: String, required: true },
  description: { type: String,default: " " },
  createdAt: { type: Date, default: Date.now },
});

const Court = mongoose.model("Court", courtSchema);
export default Court;
