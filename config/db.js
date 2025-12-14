const mongoose = require('mongoose');

const connectDB = async () => {
    const mongoURI = process.env.MONGO_URI; 
    
    if (!mongoURI) {
        console.error('FATAL: MONGO_URI environment variable is not set!');
        process.exit(1);
    }
    
    try {
        await mongoose.connect(mongoURI);
        console.log('>>> SUCCESS: MongoDB Connected...'); 
    } catch (err) {
        console.error('>>> FATAL ERROR: MongoDB Connection Failed!'); 
        console.error(err.message);
        process.exit(1); 
    }
};

module.exports = connectDB;