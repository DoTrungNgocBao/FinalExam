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
            console.log(`Website: http://localhost:${PORT}`);
            console.log(`API: http://localhost:${PORT}/api/health`);
            console.log('=================================');
        });
    } catch (error) {
        console.error('Khởi động thất bại:', error.message);
        process.exit(1);
    }
};

startServer();