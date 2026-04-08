import mongoose from "mongoose";

const UserProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  about: {
    age: Number,
    height: Number,
    weight: Number,
    color: String,
    about: String,
  },
  preferences: {
    ageRange: String,
    nationality: String,
    weightRange: String,
    heightRange: String,
    hobby: String,
    location: String,
    goal: String,
  },
  avatarId: { type: mongoose.Schema.Types.ObjectId, ref: "Avatar", required: true },
}, { timestamps: true });

export default mongoose.model("UserProfile", UserProfileSchema);
