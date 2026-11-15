import mongoose from 'mongoose';

export const connectDB = async () => {
  // Reuse existing connection in serverless environment
  if (mongoose.connection.readyState >= 1) {
    return;
  }

  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error('[MongoDB Error]: MONGO_URI is not defined in environment variables.');
    throw new Error('MONGO_URI is not defined');
  }

  try {
    const conn = await mongoose.connect(uri);
    console.log(`[MongoDB Connected]: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[MongoDB Connection Error]: ${error.message}`);
    throw error;
  }
};
