const mongoose = require('mongoose');

const connectDB = async () => {
    await mongoose.connect(process.env.MONGO_URI);

    console.log('=================================');
    console.log('MongoDB connected successfully');
    console.log('Database:', mongoose.connection.name);
    console.log('=================================');
};

module.exports = connectDB;