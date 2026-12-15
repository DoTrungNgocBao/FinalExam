
require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const connectDB = require('../config/db');
const User = require('../models/User');

const seedUsers = async () => {
    try {
        if (process.env.NODE_ENV !== 'development') {
            throw new Error(
                'Chỉ được tạo tài khoản mẫu trong môi trường development'
            );
        }

        await connectDB();
        await User.init();

        const users = [
            {
                fullname: 'Ocean Express Admin',
                email: 'admin@oceanexpress.vn',
                role: 'admin'
            },
            {
                fullname: 'Tài xế Ocean Express',
                email: 'driver@oceanexpress.vn',
                role: 'driver'
            },
            {
                fullname: 'Hành khách Ocean Express',
                email: 'passenger@oceanexpress.vn',
                role: 'passenger'
            }
        ];

        const password = await bcrypt.hash(
            'OceanDemo2026!',
            12
        );

        for (const item of users) {
            const existing = await User.findOne({
                email: item.email
            });

            if (!existing) {
                await User.create({
                    ...item,
                    password,
                    active: true
                });

                console.log('Đã tạo:', item.email);
            } else {
                console.log('Đã tồn tại:', item.email);
            }
        }

        console.log('================================');
        console.log('TAO TAI KHOAN MAU THANH CONG');
        console.log('================================');

    } catch (error) {
        console.error('Lỗi:', error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

seedUsers();
