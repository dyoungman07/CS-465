const express = require('express');
const router = express.Router();
const tripsController = require('../controllers/trips');

// Trip API routes.
router.get('/trips', tripsController.tripsList);
router.get('/trips/:tripCode', tripsController.tripsFindByCode);
router.post('/trips', tripsController.tripsAdd);
router.put('/trips/:tripCode', tripsController.tripsUpdate);
router.delete('/trips/:tripCode', tripsController.tripsDelete);

module.exports = router;
