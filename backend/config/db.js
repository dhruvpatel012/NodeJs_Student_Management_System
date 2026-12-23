const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log("Database Connection Failed:", error.message);

    // stop server if DB connection fails
    process.exit(1);
  }  
};

module.exports = connectDB;
