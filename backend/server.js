
require('dotenv').config();

const connectDB = require('./config/db');
const app = require('./app');

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, '0.0.0.0', () => {
            console.log('=================================');
            console.log('OCEAN EXPRESS NHA TRANG');
            console.log('SERVER ONLINE');
            console.log('Port:', PORT);
            console.log('=================================');
        });

    } catch (error) {
        console.error('Khoi dong that bai:', error.message);
        process.exit(1);
    }
};

startServer();
