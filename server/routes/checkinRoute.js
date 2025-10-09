import express from "express";
import { checkin } from "../controllers/checkinController.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();
router.post("/", auth(["ARTIST"]), checkin);

export default router;
