const { MongoClient } = require('mongodb');
require('dotenv').config();

const uri = process.env.MONGO_URI;
const dbName = process.env.DB_NAME || 'passport-app';

const client = new MongoClient(uri);
let db;

const connectDB = async () => {
  if (db) return db;

  await client.connect();
  db = client.db(dbName);
  console.log(`MongoDB connected: ${dbName}`);
  return db;
};

const getDB = () => {
  if (!db) {
    throw new Error('Database not initialized. Call connectDB() before using getDB().');
  }
  return db;
};

module.exports = {
  connectDB,
  getDB,
  client,
};