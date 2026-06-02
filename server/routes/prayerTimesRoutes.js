// Import express so we can create a router.
import express from "express";

// Import the controller that fetches prayer times.
import { getPrayerTimes } from "../controllers/prayerTimesController.js";

// Create a new Express router.
const router = express.Router();

// Run getPrayerTimes when a GET request reaches /api/prayer-times.
router.get("/", getPrayerTimes);

// Export the router so server.js can use it.
export default router;
