import express from "express";
import { googleAuth } from "./auth.controller.js";
const router = express.Router();

router.post("/google", googleAuth);

export default router;
