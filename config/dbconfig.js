const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.DB_URL, {
      dbName: 'sample_mflix' // Explicitly connect to sample_mflix database
    });
    console.log(`MongoDB Connected: ${conn.connection.host}, DB: ${conn.connection.name}`);
  } catch (error) {
    console.error(`Database connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
