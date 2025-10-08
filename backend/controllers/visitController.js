// controllers/visitsController.js

// ✅ Corrected path to match the plural model filename: Visits.js
import Visit from '../models/Visits.js'; 

// @desc    Get all visits
// @route   GET /api/visits
export const getVisits = async (req, res) => {
    try {
        const visits = await Visit.find().sort({ createdAt: -1 }); 
        res.status(200).json(visits);
    } catch (err) {
        console.error('Error fetching visits:', err.message);
        res.status(500).json({ message: 'Server error retrieving visits.' });
    }
};

// @desc    Create a new visit
// @route   POST /api/visits
export const createVisit = async (req, res) => {
    try {
        const newVisit = new Visit(req.body);
        const savedVisit = await newVisit.save();
        res.status(201).json(savedVisit); 
    } catch (err) {
        console.error('Error creating visit:', err.message);
        if (err.name === 'ValidationError') {
            return res.status(400).json({ message: err.message });
        }
        res.status(500).json({ message: 'Server error creating visit.' });
    }
};

// @desc    Delete a specific visit
// @route   DELETE /api/visits/:id
export const deleteVisit = async (req, res) => {
    try {
        const visit = await Visit.findByIdAndDelete(req.params.id);

        if (!visit) {
            return res.status(404).json({ message: 'Visit not found' });
        }

        res.status(200).json({ message: 'Visit successfully deleted.', id: req.params.id });
    } catch (err) {
        console.error('Error deleting visit:', err.message);
        if (err.kind === 'ObjectId') {
             return res.status(400).json({ message: 'Invalid Visit ID format.' });
        }
        res.status(500).json({ message: 'Server error deleting visit.' });
    }
};