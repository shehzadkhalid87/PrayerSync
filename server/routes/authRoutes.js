// Import express so we can create a router.
import express from "express";

// Import auth controller functions.
import { getCurrentUser, loginUser, registerUser } from "../controllers/authController.js";

// Import middleware that protects private routes.
import protect from "../middleware/authMiddleware.js";

// Create a new Express router.
const router = express.Router();

// Register a new user when POST /api/auth/register is called.
router.post("/register", registerUser);

// Log in a user when POST /api/auth/login is called.
router.post("/login", loginUser);

// Return current user data when GET /api/auth/me is called with a valid token.
router.get("/me", protect, getCurrentUser);

// Export the router so server.js can use it.
export default router;
