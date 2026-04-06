const mongoose = require('mongoose');
require('dotenv').config();

const uri = process.env.MONGO_URI;
const dbName = process.env.DB_NAME || 'passport-app';

if (!uri) {
  throw new Error('MONGO_URI is not defined in environment variables.');
}

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  await mongoose.connect(uri, {
    dbName,
  });

  console.log(`MongoDB connected with Mongoose: ${dbName}`);
  return mongoose.connection;
};

module.exports = { connectDB, mongoose };