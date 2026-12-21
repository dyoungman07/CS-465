const express = require('express');
const router = express.Router();
const tripsController = require('../controllers/trips');
const authenticationController = require('../controllers/authentication');
const authenticateJWT = require('../middleware-authenticate-jwt');

// User endpoints used to register and log in.
router.post('/register', authenticationController.register);
router.post('/login', authenticationController.login);

// Trip information can be viewed without logging in.
router.get('/trips', tripsController.tripsList);
router.get('/trips/:tripCode', tripsController.tripsFindByCode);

// A valid login is required to add, update, or delete trips.
router.post('/trips', authenticateJWT, tripsController.tripsAdd);
router.put('/trips/:tripCode', authenticateJWT, tripsController.tripsUpdate);
router.delete('/trips/:tripCode', authenticateJWT, tripsController.tripsDelete);

module.exports = router;
