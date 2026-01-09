const mongoose = require('mongoose');

const dbConnection = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log('Connected');
  } catch (error) {
    console.log('Failed to connect to DB with message', error.message);
    process.exit(1);
  }
};

module.exports = dbConnection;
