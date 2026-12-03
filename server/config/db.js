import 'dotenv/config';
import mongoose from 'mongoose';

export async function connectDB(){
    try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB via Mongoose!');
  } catch (err) {
    console.error('Connection error:', err);
    process.exit(1)
  }
}

// export default connectDB;