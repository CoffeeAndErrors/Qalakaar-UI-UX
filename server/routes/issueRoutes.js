import express from "express";
import {submitFeedback,getFeedback,deleteFeedback,editFeedback} from "../controllers/FeedbackController.js";
import { auth } from "../middleware/auth.js";
import { submitIssue, getAllIssues, updateIssue, deleteIssue } from "../controllers/issueController.js";

const router = express.Router();

// Only admin can fetch all issues
router.get("/", auth(["ADMIN","COORDINATOR"]), getAllIssues);

// Users submit issues themselves
router.post("/", auth(), submitIssue);
router.post("/submit-feedback",auth(),submitFeedback);
router.get("/get-feedback/:eventId",auth(),getFeedback);
router.delete("/delete/:feedbackId",auth("ADMIN"),deleteFeedback);
router.put("/edit/:feedbackId",auth(["CLIENT","ADMIN"]),editFeedback);

// Update and delete issues (owner or admin only)
router.put("/:id", auth(), updateIssue);
router.delete("/:id", auth(), deleteIssue);

export default router;
