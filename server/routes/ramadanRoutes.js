// Import express so we can create a router.
import express from "express";

// Import Ramadan controller functions.
import { getRamadanCalendar, getRamadanStatus } from "../controllers/ramadanController.js";

// Create a new Express router.
const router = express.Router();

// Return Ramadan mode status.
router.get("/status", getRamadanStatus);

// Return a 30 day Ramadan calendar.
router.get("/calendar", getRamadanCalendar);

// Export the router so server.js can mount it.
export default router;
