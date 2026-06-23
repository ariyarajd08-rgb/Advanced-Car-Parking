const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/advanced_parking_system';
  
  console.log('Connecting to database...');
  try {
    // Attempt Mongoose connection with a short 3-second timeout
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 3000
    });
    process.env.USE_MONGODB = 'true';
    console.log('Successfully connected to MongoDB.');
  } catch (error) {
    console.warn('\n================================================================');
    console.warn('WARNING: MongoDB connection failed.');
    console.warn(`Error details: ${error.message}`);
    console.warn('Fallback active: The system will run using JSON File Database.');
    console.warn('Data will be persisted locally in: backend/data/');
    console.warn('================================================================\n');
    process.env.USE_MONGODB = 'false';
  }
};

module.exports = connectDB;
