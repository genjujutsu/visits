// backend/server.js 

// Use 'import' instead of 'require'
// 🧹 CLEANUP: Use standard const assignment for .env setup
import * as dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

// Import your routes file (Must be correct path and use .js extension)
import visitRoutes from './routes/visitroutes.js'; 

// 🧹 CLEANUP: Use destructuring for clarity and to satisfy some linters
const { MONGO_URI: DB_URI } = process.env; 

console.log("DEBUG MONGO_URI:", DB_URI);

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = DB_URI; // Use the destructured name

// --- 1. Database Connection Logic ---
const connectDB = async () => {
try {
 if (!MONGO_URI) { console.error('FATAL: MONGO_URI is not defined in the .env file.');
 process.exit(1);
}

 await mongoose.connect(MONGO_URI);
 console.log('MongoDB Atlas Connected Successfully! 🚀');
  } catch (err) {
 console.error('MongoDB connection error:', err.message); // Exit process with failure
  process.exit(1); 
}
};

// Execute the database connection
connectDB();

// --- 2. Middleware Setup (Essential for API) ---

// ✅ FIX: Increase the limit to 50MB to accommodate the large Base64 image string.
// Body parser: Allows the server to read JSON data from client requests
app.use(express.json({ limit: '50mb' })); 

// CORS: Allows your frontend (React Native) to make requests to the backend
app.use(cors()); 

// Simple welcome route for testing server status
app.get('/', (req, res) => res.send('API is running. Access routes at /api/visits.'));

// --- 3. Route Mounting ---
// All requests starting with /api/visits will be handled by visitRoutes
app.use('/api/visits', visitRoutes); 

// --- 4. Server Start (FIXED) ---
// ✅ FIX: Listen on '0.0.0.0' to accept connections from external devices (your mobile phone)
app.listen(PORT, '0.0.0.0', () => 
 console.log(`Server listening on host 0.0.0.0 on port ${PORT}`)
);