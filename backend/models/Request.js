import mongoose from "mongoose";

const requestSchema = new mongoose.Schema({
    requestName: { type: String, required: true},
    description: { type: String,  required: true},
    files: [{ filename: String, path: String, mimetype: String,},],
    totalDocuments: { type: Number, default: 0 },
    totalSignedDocuments: { type: Number, default: 0, },
   },
  { timestamps: true } 
);

export default mongoose.model("Request", requestSchema);
