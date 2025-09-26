const mongoose = require("mongoose");

var clc = require("cli-color");

var done = clc.magentaBright.bold;

const connectDB = async () => {
  const conn = await mongoose.connect(
    process.env.MONGODB_URI || "mongodb://localhost:27017/eventmanager",
    {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    }
  );

  console.log(done(`MongoDB Connected: ${conn.connection.host}`));
};

module.exports = connectDB;
