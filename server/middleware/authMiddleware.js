// Import jsonwebtoken so we can verify JWT tokens.
import jwt from "jsonwebtoken";

// Import the User model so we can load the logged-in user.
import User from "../models/User.js";

// Create middleware that protects private routes.
const protect = async (req, res, next) => {
  // Read the Authorization header from the request.
  const authHeader = req.headers.authorization;

  // Check that the header exists and starts with "Bearer ".
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    // Send an error if there is no valid token header.
    return res.status(401).json({ message: "Not authorized. No token provided." });
  }

  // Remove "Bearer " from the header and keep only the token.
  const token = authHeader.split(" ")[1];

  // Try to verify the token.
  try {
    // Decode the token using the secret from the .env file.
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find the user by id and remove the password from the result.
    const user = await User.findById(decoded.id).select("-password");

    // Check that the user still exists in MongoDB.
    if (!user) {
      // Send an error if the token belongs to a deleted user.
      return res.status(401).json({ message: "Not authorized. User no longer exists." });
    }

    // Attach the safe user object to the request for later route handlers.
    req.user = user;

    // Continue to the next middleware or controller.
    next();
  } catch (error) {
    // Send an error if the token is invalid or expired.
    return res.status(401).json({ message: "Not authorized. Token failed." });
  }
};

// Export the middleware so routes can use it later.
export default protect;
