import express from "express";
import {newReq } from "../controllers/reqController.js";
const router = express.Router();

router.post("/request",newReq)

export default router;
