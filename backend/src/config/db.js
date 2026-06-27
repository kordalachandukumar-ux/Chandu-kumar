import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';

let isFallbackMode = false;
const fallbackDataPath = path.resolve('data');

// Ensure data directory exists for fallback
if (!fs.existsSync(fallbackDataPath)) {
  fs.mkdirSync(fallbackDataPath, { recursive: true });
}

export const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/srinivas_associates';
  
  try {
    mongoose.set('strictQuery', false);
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 3000 // 3 seconds timeout
    });
    console.log('MongoDB Connected Successfully');
  } catch (error) {
    console.warn('⚠️ MongoDB connection failed. Falling back to local JSON file storage.');
    console.warn(`Error detail: ${error.message}`);
    isFallbackMode = true;
  }
};

export const getFallbackMode = () => isFallbackMode;

// Helper helper for JSON-based fallback saving
export const saveToFallback = async (collection, data) => {
  const filePath = path.join(fallbackDataPath, `${collection}.json`);
  let currentData = [];
  
  if (fs.existsSync(filePath)) {
    try {
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      currentData = JSON.parse(fileContent);
    } catch (e) {
      currentData = [];
    }
  }
  
  const record = {
    _id: new Date().getTime().toString(36) + Math.random().toString(36).substr(2, 5),
    ...data,
    createdAt: new Date().toISOString()
  };
  
  currentData.push(record);
  fs.writeFileSync(filePath, JSON.stringify(currentData, null, 2), 'utf-8');
  return record;
};
