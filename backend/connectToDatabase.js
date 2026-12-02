const dns = require('dns');
const mongoose = require('mongoose')

const connectToDatabase = async () => {
    try {
        const uri = process.env.MONGODB_URI;
        if (!uri) {
            throw new Error('MONGODB_URI environment variable is required');
        }

        try {
            await mongoose.connect(uri);
        } catch (err) {
            if (uri.startsWith('mongodb+srv://') && (err.code === 'ECONNREFUSED' || err.syscall === 'querySrv')) {
                dns.setServers(['8.8.8.8', '1.1.1.1']);
                await mongoose.connect(uri);
            } else {
                throw err;
            }
        }
        console.log("Database connected");
    } catch (error) {
        console.error('Database connection failed:', error);
        throw error;
    }
}

module.exports = { connectToDatabase } 