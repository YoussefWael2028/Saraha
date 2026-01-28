import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/myLocalDB');
    console.log(' Connected to MongoDB successfully');
  } catch (error) {
    console.error(' MongoDB connection failed:', error);
    throw error;
  }
};
