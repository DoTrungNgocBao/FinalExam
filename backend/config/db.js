
const mongoose = require('mongoose');

const connectDB = async () => {
    let uri = process.env.MONGO_URI || '';

    uri = uri
        .trim()
        .replace(/^MONGO_URI\s*=\s*/i, '')
        .replace(/^["']|["']$/g, '')
        .trim();

    if (!uri) {
        throw new Error('Thieu bien moi truong MONGO_URI');
    }

    if (
        !uri.startsWith('mongodb://') &&
        !uri.startsWith('mongodb+srv://')
    ) {
        throw new Error('MONGO_URI sai dinh dang');
    }

    console.log('MongoDB URI format: OK');

    await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 15000
    });

    console.log('MongoDB connected successfully');
    console.log('Database:', mongoose.connection.name);
};

module.exports = connectDB;
