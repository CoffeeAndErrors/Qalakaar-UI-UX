import express from "express";
import { submitOnboarding, getPendingOnboardings, approveOnboarding, getAllonboardingForm,deleteOnboarding, updateOnboarding } from "../controllers/onboardingController.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();
router.post("/",auth(["ARTIST","ADMIN"]), submitOnboarding);
router.put("/:id", auth(["ADMIN","ARTIST"]), updateOnboarding);
router.get("/pending", auth(["CLIENT", "COORDINATOR", "ARTIST"]), getPendingOnboardings);
router.post("/:id/approve", auth(["CLIENT", "COORDINATOR", "ARTIST"]), approveOnboarding);
router.get("/showonboarding", auth(["ADMIN"]), getAllonboardingForm);
router.delete("/:id", auth(["ADMIN"]), deleteOnboarding);

export default router;
