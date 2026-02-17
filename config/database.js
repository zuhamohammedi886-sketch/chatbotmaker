const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/angle';
        
        await mongoose.connect(mongoUri, {
            serverSelectionTimeoutMS: 5000,
            retryWrites: false
        });
        
        console.log("✓ MongoDB connected successfully");
        return true;
    }
    catch (error) {
        console.error('MongoDB connection error:', error.message);
        console.log('Attempting local MongoDB at mongodb://localhost:27017/angle');
        
        try {
            await mongoose.connect('mongodb://localhost:27017/angle', {
                serverSelectionTimeoutMS: 5000,
                retryWrites: false
            });
            console.log("✓ Local MongoDB connected");
            return true;
        } catch (localError) {
            console.error('Local MongoDB also failed:', localError.message);
            console.log('\n⚠️  MongoDB not available. Make sure MongoDB is running locally:');
            console.log('   Windows: mongod.exe');
            console.log('   Or whitelist your IP in MongoDB Atlas settings');
            return false;
        }
    }
};

module.exports = connectDB;
