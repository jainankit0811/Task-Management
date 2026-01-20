import mongoose from 'mongoose';

/**
 * Connect to MongoDB database
 * Uses connection string from environment variables
 */
const connectDB = async () => {
  try {
    // Connect to MongoDB using the URI from .env file
    const conn = await mongoose.connect(process.env.MONGO_URI);
    
    console.log("MongoDB Connected");
  } catch (error) {
    console.log("Error connecting to MongoDB");
    // Exit process with failure
    process.exit(1);
  }
};

export default connectDB;
