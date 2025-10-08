// routes/visitRoutes.js (or routes/visits.js)

import express from 'express';
// ✅ CORRECT PATH: Go up one level (to backend) then down into controllers
import * as visitController from '../Controllers/visitController.js'; 

const router = express.Router();

router.route('/')
    .get(visitController.getVisits)
    .post(visitController.createVisit);

router.route('/:id')
    .delete(visitController.deleteVisit);

export default router;