const mongoose = require("mongoose");

async function connect_db() {
  try {
    const URI = process.env.MONGO_URI;

    await mongoose.connect(URI);
    console.log("MongoDB connected");
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}

module.exports = connect_db;
