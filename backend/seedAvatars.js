import mongoose from "mongoose";
import Avatar from "./model/Avatar.js";
import dotenv from "dotenv";

dotenv.config();

const avatars = [];

// 50 male avatars
for (let i = 1; i <= 50; i++) {
  avatars.push({
    url: `https://i.pravatar.cc/100?img=${i}`,
    category: "male",
  });
}

// 50 female avatars
for (let i = 51; i <= 100; i++) {
  avatars.push({
    url: `https://i.pravatar.cc/100?img=${i}`,
    category: "female",
  });
}

async function seedAvatars() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    await Avatar.insertMany(avatars);
    console.log("100 avatars added with categories!");
    mongoose.disconnect();
  } catch (err) {
    console.error(err);
  }
}

seedAvatars();
