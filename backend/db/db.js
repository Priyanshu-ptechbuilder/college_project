import mongoose from "mongoose";

const connectToDatabase = async() => {
    try {
        if (!process.env.MONGODB_URL) {
            throw new Error('MONGODB_URL not defined in environment variables');
        }
        
        await mongoose.connect(process.env.MONGODB_URL);
        console.log('Database connected');
    } catch(error) {
        console.error('Database connection failed');
        process.exit(1);
    }
}

export default connectToDatabase

