// Import dotenv so we can read variables from a .env file.
import dotenv from "dotenv";

// Import express so we can create the backend server.
import express from "express";

// Import cors so the React app can call the backend from another port.
import cors from "cors";

// Import the MongoDB connection function.
import connectDB from "./config/db.js";

// Import meeting API routes.
import meetingRoutes from "./routes/meetingRoutes.js";

// Import authentication API routes.
import authRoutes from "./routes/authRoutes.js";

// Import prayer times API routes.
import prayerTimesRoutes from "./routes/prayerTimesRoutes.js";

// Import payment API routes.
import paymentRoutes from "./routes/paymentRoutes.js";

// Import Ramadan mode API routes.
import ramadanRoutes from "./routes/ramadanRoutes.js";

// Import the Stripe webhook handler.
import { handleStripeWebhook } from "./controllers/paymentController.js";

// Import notification cron jobs.
import { startNotificationJobs } from "./services/notificationScheduler.js";

// Load environment variables from .env into process.env.
dotenv.config();

// Connect the server to MongoDB.
connectDB();

// Create the Express application.
const app = express();

// Choose the port from .env, or use 5000 if no port is provided.
const PORT = process.env.PORT || 5000;

// Allow requests from the frontend.
app.use(cors());

// Use a raw body parser for Stripe webhooks before JSON parsing.
app.post("/api/payment/webhook", express.raw({ type: "application/json" }), handleStripeWebhook);

// Allow Express to understand JSON request bodies.
app.use(express.json());

// Create a simple health-check route for testing the server.
app.get("/", (req, res) => {
  // Send a simple text response to show the server is running.
  res.send("PrayerSync API is running.");
});

// Use meeting routes for all URLs that start with /api/meetings.
app.use("/api/meetings", meetingRoutes);

// Use auth routes for all URLs that start with /api/auth.
app.use("/api/auth", authRoutes);

// Use prayer times routes for all URLs that start with /api/prayer-times.
app.use("/api/prayer-times", prayerTimesRoutes);

// Use payment routes for all URLs that start with /api/payment.
app.use("/api/payment", paymentRoutes);

// Use Ramadan routes for all URLs that start with /api/ramadan.
app.use("/api/ramadan", ramadanRoutes);

// Start the server and listen for requests.
app.listen(PORT, () => {
  // Show the server URL in the terminal.
  console.log(`PrayerSync server running on http://localhost:${PORT}`);

  // Start WhatsApp reminder and daily schedule jobs.
  startNotificationJobs();
});
