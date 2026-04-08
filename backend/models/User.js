import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String,default:"" },
    lastName: { type: String,default:""  },
    phone: { type: String,default:""  },
    email: { type: String, required: true, unique: true },
    password:{ type: String, required: true, unique: true },
    role: { type: String, enum: ["Admin", "Officer", "Reader"], required: true },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;
