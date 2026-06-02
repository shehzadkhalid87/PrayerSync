// Import bcryptjs so passwords can be hashed and compared safely.
import bcrypt from "bcryptjs";

// Import jsonwebtoken so the backend can create JWT login tokens.
import jwt from "jsonwebtoken";

// Import the User model so auth routes can read and write users in MongoDB.
import User from "../models/User.js";

// Create a helper function that signs a JWT for a user.
const createToken = (userId) => {
  // Sign a token that stores only the user's database id.
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    // Expire the token after 7 days.
    expiresIn: "7d",
  });
};

// Create a helper function that removes the password from user responses.
const buildUserResponse = (user) => {
  // Return only safe user fields to the frontend.
  return {
    // Send the user's database id.
    id: user._id,
    // Send the user's name.
    name: user.name,
    // Send the user's email.
    email: user.email,
    // Send the user's city.
    city: user.city,
    // Send the user's country.
    country: user.country,
    // Send the user's subscription plan.
    subscriptionPlan: user.subscriptionPlan,
    // Send the Stripe customer id.
    stripeCustomerId: user.stripeCustomerId,
    // Send the Stripe subscription id.
    stripeSubscriptionId: user.stripeSubscriptionId,
    // Send the account creation date.
    createdAt: user.createdAt,
  };
};

// Register a new user for POST /api/auth/register.
export const registerUser = async (req, res) => {
  // Read registration fields from the request body.
  const { name, email, password, city, country } = req.body;

  // Check that required fields were provided.
  if (!name || !email || !password) {
    // Return a bad request response when fields are missing.
    return res.status(400).json({ message: "Name, email, and password are required." });
  }

  // Try to create the new user.
  try {
    // Look for an existing account with the same email.
    const existingUser = await User.findOne({ email });

    // Stop registration if the email is already used.
    if (existingUser) {
      // Return a clear duplicate-account message.
      return res.status(400).json({ message: "A user with this email already exists." });
    }

    // Generate a bcrypt salt for hashing.
    const salt = await bcrypt.genSalt(10);

    // Hash the plain password before saving it.
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create the user in MongoDB.
    const user = await User.create({
      // Save the user's name.
      name,
      // Save the user's email.
      email,
      // Save the hashed password.
      password: hashedPassword,
      // Save the user's city.
      city,
      // Save the user's country.
      country,
    });

    // Create a JWT token for the new user.
    const token = createToken(user._id);

    // Send the token and safe user details to the frontend.
    return res.status(201).json({ token, user: buildUserResponse(user) });
  } catch (error) {
    // Log the error for backend debugging.
    console.error(error.message);

    // Return a friendly server error.
    return res.status(500).json({ message: "Could not register user." });
  }
};

// Log in an existing user for POST /api/auth/login.
export const loginUser = async (req, res) => {
  // Read login fields from the request body.
  const { email, password } = req.body;

  // Check that both login fields were provided.
  if (!email || !password) {
    // Return a bad request response when fields are missing.
    return res.status(400).json({ message: "Email and password are required." });
  }

  // Try to find and authenticate the user.
  try {
    // Find the user by email.
    const user = await User.findOne({ email });

    // Stop login when the email does not exist.
    if (!user) {
      // Return the same style of message for invalid credentials.
      return res.status(401).json({ message: "Invalid email or password." });
    }

    // Compare the typed password with the stored hashed password.
    const passwordMatches = await bcrypt.compare(password, user.password);

    // Stop login when the password is wrong.
    if (!passwordMatches) {
      // Return the same style of message for invalid credentials.
      return res.status(401).json({ message: "Invalid email or password." });
    }

    // Create a JWT token for the logged-in user.
    const token = createToken(user._id);

    // Send the token and safe user details to the frontend.
    return res.json({ token, user: buildUserResponse(user) });
  } catch (error) {
    // Log the error for backend debugging.
    console.error(error.message);

    // Return a friendly server error.
    return res.status(500).json({ message: "Could not log in user." });
  }
};

// Return the current logged-in user for GET /api/auth/me.
export const getCurrentUser = async (req, res) => {
  // Return the safe user details placed on req.user by auth middleware.
  return res.json({ user: buildUserResponse(req.user) });
};
