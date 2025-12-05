import express from "express";
import { compareProposals } from "../controllers/proposal.controller.js";
const router = express.Router();

router.get("/compare/:rfpId", compareProposals);

export default router;
