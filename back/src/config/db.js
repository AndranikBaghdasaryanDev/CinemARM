const mongoose = require('mongoose');
const env = require('./env');

const connectDB = async () => {
    try { 
        const result = await mongoose.connect(env.mongoUri)
        console.log('MongoDB connected successfully...');
    } catch (err) {
        console.log(`MongoDB connection Error ${err.message}`);
        process.exit(1);
    }
}

module.exports = connectDB;