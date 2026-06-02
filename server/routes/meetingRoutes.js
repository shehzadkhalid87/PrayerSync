// Import express so we can create a router.
import express from "express";

// Import the controller function that checks a meeting.
import { checkMeeting } from "../controllers/meetingController.js";

// Create a new router object.
const router = express.Router();

// Run checkMeeting when a POST request reaches /api/meetings/check.
router.post("/check", checkMeeting);

// Export the router so server.js can use it.
export default router;
