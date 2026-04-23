const mongoose = require('mongoose');

/**
 * Connect to MongoDB using MONGODB_URI from environment.
 */
async function connectDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is not defined in environment variables');
  }

  mongoose.set('strictQuery', true);

  await mongoose.connect(uri, {
    autoIndex: process.env.NODE_ENV !== 'production',
  });
}

module.exports = { connectDatabase };
