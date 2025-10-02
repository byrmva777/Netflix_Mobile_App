import express from "express";
import { sendVerificationCode } from "../controllers/email.controller.js";

const router = express.Router();

router.post("/emailVerificationCode", sendVerificationCode);

export default router;
