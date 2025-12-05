import express from "express";
import { addVendor, getVendors } from "../controllers/vendor.controller.js";
const router = express.Router();

router.post("/", addVendor);
router.get("/", getVendors);

export default router;
