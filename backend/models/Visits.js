 // models/Visit.js

import mongoose from 'mongoose'; // Replaced require() with import

const VisitSchema = new mongoose.Schema({
    taskName: {
        type: String,
        required: [true, 'Task name is required'],
        trim: true,
    },
    type: {
        type: String,
        required: [true, 'Visit type is required'],
    },
    notes: {
        type: String,
    },
    date: {
        // Storing as String based on your frontend's date.toDateString()
        type: String, 
        required: [true, 'Date is required'],
    },
    image: {
        // This will store the image URI (local or remote URL)
        type: String, 
    },
}, { 
    timestamps: true // Adds createdAt and updatedAt fields
});

// Replaced module.exports with export default
export default mongoose.model('Visit', VisitSchema);