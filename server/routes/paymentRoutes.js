// Import express so we can create a router.
import express from "express";

// Import payment controller functions.
import { cancelSubscription, createCheckoutSession } from "../controllers/paymentController.js";

// Import middleware that protects private routes.
import protect from "../middleware/authMiddleware.js";

// Create a new Express router.
const router = express.Router();

// Create a Stripe checkout session for a logged-in user.
router.post("/create-checkout", protect, createCheckoutSession);

// Cancel the logged-in user's subscription.
router.post("/cancel-subscription", protect, cancelSubscription);

// Export the router so server.js can use it.
export default router;
