const dns = require("dns");

const mongoose = require("mongoose");

// Use public DNS servers for MongoDB Atlas SRV resolution
dns.setServers([
    "8.8.8.8",
    "1.1.1.1"
]);

const connectDB = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing from .env");
        }

        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 15000
        });

        console.log("✅ MongoDB Atlas connected successfully!");
    } catch (error) {
        console.error("❌ MongoDB Atlas connection failed:");
        console.error(error.message);
    }
};

module.exports = connectDB;