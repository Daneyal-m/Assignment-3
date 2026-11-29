// connects the application to MongoDB

const mongoose = require('mongoose');

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
            console.log('Connected to MongoDB');
        } catch (err) { // if there is an error connecting to MongoDB, show the error message and exit the application
            console.error('MongoDB connection error:', err.message);
            process.exit(1);

        }
    }

module.exports = connectDB; // app.js calls this function to connect to MongoDB before starting the server
