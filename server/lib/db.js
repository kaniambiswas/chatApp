import mongoose from "mongoose";
import dns from "dns";

// Force Node.js to use Google's DNS servers to resolve MongoDB SRV records
dns.setServers(["8.8.8.8", "8.8.4.4"]);

export const connectDB = async () => {
    try {
        mongoose.connection.on('connected', () => console.log('Database Connected'));
        
        // Pass MONGODB_URI directly without appending /chatApp
        await mongoose.connect(process.env.MONGODB_URI);

    } catch (error) {
        console.log("Database connection error:", error);
    }
}