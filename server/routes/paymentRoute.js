import express from "express";
import { paymentDetails  } from "../controllers/paymentDetailsController.js";
// import { auth } from "../middleware/auth.js";

const router = express.Router();
// router.get("/:userId", auth(["ARTIST"]), getPayments);
router.post("/", paymentDetails);

export default router;
// /