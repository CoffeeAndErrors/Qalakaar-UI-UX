import express from "express";
import { createEvent, getUpcomingEvents,getEvents,getEventDetails,deleteEvents } from "../controllers/eventController.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();
router.post("/", auth(["CLIENT"]), createEvent);
router.get("/upcoming", auth(["ARTIST", "COORDINATOR","CLIENT","ADMIN"]), getUpcomingEvents);
router.get("/:eventId",auth(),getEventDetails);
router.get("/",auth(),getEvents);
router.delete("/delete/:eventId",auth(["ADMIN"]),deleteEvents);
router.post("/", auth(["CLIENT","COORDINATOR","ADMIN"]), createEvent);
router.get("/upcoming", auth(["ARTIST", "COORDINATOR"]), getUpcomingEvents);

export default router;
