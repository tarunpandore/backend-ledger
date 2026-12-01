const mongoose = require('mongoose');

/**
 * Connect to MongoDB database.
 * Returns the connection promise so the server starts after DB readiness.
 */
function connectToDB() {
    if (!process.env.MONGODB_URI) {
        console.error("MONGODB_URI environment variable is required.");
        process.exit(1);
    }

    return mongoose.connect(process.env.MONGODB_URI)
        .then(() => {
            console.log("MongoDB connection established successfully.");
        })
        .catch((err) => {
            console.error("Error connecting to MongoDB:", err.message);
            process.exit(1);
        });
}

module.exports = connectToDB;
