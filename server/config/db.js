// Import mongoose so we can connect Node.js to MongoDB.
import mongoose from "mongoose";

// Create an async function because connecting to MongoDB takes time.
const connectDB = async () => {
  // Try to connect to MongoDB.
  try {
    // Use the MONGO_URI value from the .env file.
    const connection = await mongoose.connect(process.env.MONGO_URI);

    // Show the database host in the terminal after a successful connection.
    console.log(`MongoDB connected: ${connection.connection.host}`);
  } catch (error) {
    // Show the error message if MongoDB connection fails.
    console.error(`MongoDB connection error: ${error.message}`);

    // Stop the server because the app needs the database to work correctly.
    process.exit(1);
  }
};

// Export the function so server.js can use it.
export default connectDB;
