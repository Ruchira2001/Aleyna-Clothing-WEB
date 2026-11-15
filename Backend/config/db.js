const mongoose = require('mongoose');
const { MongoClient } = require('mongodb');
const { autoSeedIfEmpty } = require('../seed/seeder');

const getUri = () => {
  return process.env.MONGODB_URI || 'mongodb+srv://lynexstudios_db_user:<db_password>@cluster0.jxdo7jg.mongodb.net/aleyna_clothing?retryWrites=true&w=majority';
};

let nativeClient = null;

// Native MongoClient helper matching Atlas snippet
async function connectToMongoDB() {
  const uri = getUri();
  if (uri.includes('<db_password>')) {
    console.warn('⚠️ [MongoDB Notice] Please replace <db_password> in backend/.env with your real database user password.');
    return null;
  }
  try {
    nativeClient = new MongoClient(uri);
    await nativeClient.connect();
    console.log('You successfully connected to MongoDB (Native Driver)!');
    return nativeClient;
  } catch (err) {
    console.error('Native MongoDB Connection Error:', err.message);
  }
}

async function disconnectFromMongoDB() {
  if (nativeClient) {
    await nativeClient.close();
    console.log('Disconnected from MongoDB (Native Driver).');
  }
}

// Mongoose Connection for Express REST API Models
const connectDB = async () => {
  const uri = getUri();

  if (!uri || uri.includes('<db_password>')) {
    console.warn('⚠️ [MongoDB Notice] Please replace <db_password> in backend/.env with your real database user password.');
    console.warn('   Click "Copy" next to Password in your MongoDB Atlas modal and paste it into backend/.env.');
    return;
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`✅ [MongoDB Connected] Host: ${conn.connection.host} / Database: ${conn.connection.name}`);
    
    // Automatically populate live database with products, categories, orders & accounts
    await autoSeedIfEmpty();
  } catch (error) {
    console.error(`❌ [MongoDB Connection Error]: ${error.message}`);
    if (error.message.includes('authentication failed')) {
      console.warn('👉 Tip: Authentication failed ("bad auth"). Please check the exact password for lynexstudios_db_user in backend/.env.');
    } else if (error.message.includes('whitelisted')) {
      console.warn('👉 Tip: Ensure your IP is whitelisted in Atlas -> Network Access (add 0.0.0.0/0 to allow all).');
    }
  }
};

module.exports = connectDB;
module.exports.connectDB = connectDB;
module.exports.connectToMongoDB = connectToMongoDB;
module.exports.disconnectFromMongoDB = disconnectFromMongoDB;
