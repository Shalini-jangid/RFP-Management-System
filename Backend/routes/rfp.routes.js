import express from "express";
import { createRfp } from "../controllers/rfp.controller.js";
const router = express.Router();

router.post("/create", createRfp);

export default router;
