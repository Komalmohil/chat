import express from "express";
import {register,login,ForgotPass, ResetPass, checkCode,sendOTP, verifyOTP } from "../controller/authController.js";
const router = express.Router();


router.post("/send-otp", sendOTP);
router.post("/verify-otp", verifyOTP);
router.post("/register",register);
router.post("/signin",login);
router.post("/forgot-password",ForgotPass);
router.post("/reset-password/:id/:token",ResetPass);
router.post("/check-codename", checkCode);
export default router;
