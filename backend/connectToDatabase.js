const mongoose = require('mongoose')

const connectToDatabase = async () => {
    try {
        const uri = process.env.MONGODB_URI;
        if (!uri) {
            throw new Error('MONGODB_URI environment variable is required');
        }

        await mongoose.connect(uri)
        console.log("Database connected");
    } catch (error) {
        console.error('Database connection failed:', error);
        throw error;
    }
}

module.exports = { connectToDatabase } 