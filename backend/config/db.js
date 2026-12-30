import mongoose from 'mongoose';
import Project from '../models/Project.js';

export async function connectDB() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is missing from environment variables.');
  }

  await mongoose.connect(process.env.MONGODB_URI);

  console.log('--------------------------------');
  console.log('MongoDB connected successfully');
  console.log('Host:', mongoose.connection.host);
  console.log('Database:', mongoose.connection.name);
  console.log('Projects collection:', Project.collection.name);

  const projectCount = await Project.countDocuments();

  console.log('Projects found:', projectCount);
  console.log('--------------------------------');
}