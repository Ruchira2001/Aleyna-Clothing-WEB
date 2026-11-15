const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`[MongoDB Connected] Host: ${conn.connection.host} / Database: ${conn.connection.name}`);
  } catch (error) {
    console.error(`[MongoDB Connection Error]: ${error.message}`);
    console.warn(`[Tip] If using MongoDB Atlas, make sure:`);
    console.warn(` 1. In Atlas Network Access, your current IP (or 0.0.0.0/0) is whitelisted.`);
    console.warn(` 2. The full SRV hostname (e.g. cluster0.xxxxx.mongodb.net) from Atlas is in .env`);
    console.warn(` 3. If running offline, you can use local MongoDB: mongodb://127.0.0.1:27017/aleyna_clothing`);
  }
};

module.exports = connectDB;

