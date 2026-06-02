// Import mongoose so we can create a MongoDB schema and model.
import mongoose from "mongoose";

// Create a schema that describes each PrayerSync user.
const userSchema = new mongoose.Schema({
  // Store the user's full name.
  name: {
    // The name must be text.
    type: String,
    // The name is required during registration.
    required: true,
    // Remove extra spaces from the beginning and end.
    trim: true,
  },
  // Store the user's email address.
  email: {
    // The email must be text.
    type: String,
    // The email is required during registration.
    required: true,
    // Each email can belong to only one account.
    unique: true,
    // Store the email in lowercase for easier login matching.
    lowercase: true,
    // Remove extra spaces from the beginning and end.
    trim: true,
  },
  // Store the hashed password.
  password: {
    // The hashed password is stored as text.
    type: String,
    // The password is required during registration.
    required: true,
  },
  // Store the user's city for prayer time lookups.
  city: {
    // The city must be text.
    type: String,
    // Use Lahore as a beginner-friendly default.
    default: "Lahore",
  },
  // Store the user's country for prayer time lookups.
  country: {
    // The country must be text.
    type: String,
    // Use Pakistan as a beginner-friendly default.
    default: "Pakistan",
  },
  // Store the user's WhatsApp phone number for notifications.
  whatsappNumber: {
    // The WhatsApp number is stored as text like +923001234567.
    type: String,
    // This is optional because users may enable notifications later.
    default: "",
  },
  // Store the user's subscription plan.
  subscriptionPlan: {
    // The plan must be text.
    type: String,
    // Only allow these three SaaS plan values.
    enum: ["free", "pro", "business"],
    // Start new users on the free plan.
    default: "free",
  },
  // Store the Stripe customer id for billing.
  stripeCustomerId: {
    // The Stripe customer id is text.
    type: String,
    // It starts empty until the user pays.
    default: "",
  },
  // Store the Stripe subscription id for paid plans.
  stripeSubscriptionId: {
    // The Stripe subscription id is text.
    type: String,
    // It starts empty until the user subscribes.
    default: "",
  },
  // Store when the account was created.
  createdAt: {
    // The value must be a date.
    type: Date,
    // Automatically use the current date and time.
    default: Date.now,
  },
});

// Create the User model from the schema.
const User = mongoose.model("User", userSchema);

// Export the User model so controllers can use it.
export default User;
