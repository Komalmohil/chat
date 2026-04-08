import express from "express";
import {  saveProfile,getAvatars } from "../controller/questionController.js";
import authAccess from "../Middleware/authAccess.js"
const router = express.Router();

router.post("/profile/save", authAccess, saveProfile);

router.get("/avatars", authAccess,getAvatars);
export default router;
