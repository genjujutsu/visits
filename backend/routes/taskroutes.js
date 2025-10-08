// routes/visitRoutes.js

import express from 'express';
// We need to import all three functions (get, post, delete)
import { getVisits, createVisit, deleteVisit } from './controllers/visitController.js'; 

const router = express.Router();

// Route: /api/visits
router.route('/')
    .get(getVisits)
    .post(createVisit); // 🎯 This is the endpoint for your Task.js screen

// Route: /api/visits/:id
router.route('/:id')
    .delete(deleteVisit);

export default router;