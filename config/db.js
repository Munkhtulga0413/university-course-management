const mongoose = require("mongoose");

// .env-д MONGODB_URI байхгүй бол локал анхдагч хаягийг ашиглана.
// Docker Compose дотор MONGODB_URI=mongodb://mongodb:27017/... гэж өгөгдөнө.
const MONGODB_URI =
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/university_course_management";

const MAX_RETRIES = Number(process.env.DB_MAX_RETRIES || 10);
const RETRY_DELAY_MS = Number(process.env.DB_RETRY_DELAY_MS || 3000);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// MongoDB контейнер backend-ээс хойно бэлэн болж болох тул хэд хэдэн удаа оролдоно
async function connectDB() {
    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
        try {
            await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
            console.log("MongoDB connected successfully");
            return;
        } catch (error) {
            console.error(`MongoDB connection error (${attempt}/${MAX_RETRIES}):`, error.message);
            if (attempt === MAX_RETRIES) process.exit(1);
            await sleep(RETRY_DELAY_MS);
        }
    }
}

module.exports = connectDB;
module.exports.MONGODB_URI = MONGODB_URI;
