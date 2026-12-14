const Trip = require('../models/travlr');

// GET: Return all trips.
const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find({}).exec();
        return res.status(200).json(trips);
    } catch (err) {
        return res.status(500).json({ message: 'Error retrieving trips', error: err.message });
    }
};

// GET: Return one trip using its trip code.
const tripsFindByCode = async (req, res) => {
    try {
        const trip = await Trip.findOne({ code: req.params.tripCode.toUpperCase() }).exec();

        if (!trip) {
            return res.status(404).json({ message: 'Trip not found' });
        }

        return res.status(200).json(trip);
    } catch (err) {
        return res.status(500).json({ message: 'Error retrieving trip', error: err.message });
    }
};

// POST: Add a new trip.
const tripsAdd = async (req, res) => {
    try {
        const tripInfo = req.body;
        tripInfo.code = String(tripInfo.code || '').trim().toUpperCase();

        // Make sure the trip code is not already being used.
        const existingTrip = await Trip.findOne({ code: tripInfo.code }).exec();
        if (existingTrip) {
            return res.status(409).json({ message: 'A trip with that code already exists.' });
        }

        const newTrip = new Trip(tripInfo);
        const savedTrip = await newTrip.save();
        return res.status(201).json(savedTrip);
    } catch (err) {
        const status = err.name === 'ValidationError' || err.name === 'CastError' ? 400 : 500;
        return res.status(status).json({ message: 'Error adding trip', error: err.message });
    }
};

// PUT: Update an existing trip.
const tripsUpdate = async (req, res) => {
    try {
        const oldCode = req.params.tripCode.toUpperCase();
        const trip = await Trip.findOne({ code: oldCode }).exec();

        if (!trip) {
            return res.status(404).json({ message: 'Trip not found' });
        }

        const newCode = String(req.body.code || oldCode).trim().toUpperCase();

        // Check if the new code belongs to a different trip.
        if (newCode !== oldCode) {
            const existingTrip = await Trip.findOne({ code: newCode }).exec();
            if (existingTrip) {
                return res.status(409).json({ message: 'A trip with that code already exists.' });
            }
        }

        trip.code = newCode;
        trip.name = req.body.name;
        trip.length = req.body.length;
        trip.start = req.body.start;
        trip.resort = req.body.resort;
        trip.perPerson = req.body.perPerson;
        trip.image = req.body.image;
        trip.description = req.body.description;

        const updatedTrip = await trip.save();
        return res.status(200).json(updatedTrip);
    } catch (err) {
        const status = err.name === 'ValidationError' || err.name === 'CastError' ? 400 : 500;
        return res.status(status).json({ message: 'Error updating trip', error: err.message });
    }
};

// DELETE: Remove a trip using its trip code.
const tripsDelete = async (req, res) => {
    try {
        const trip = await Trip.findOneAndDelete({
            code: req.params.tripCode.toUpperCase()
        }).exec();

        if (!trip) {
            return res.status(404).json({ message: 'Trip not found' });
        }

        return res.status(200).json({ message: 'Trip deleted successfully' });
    } catch (err) {
        return res.status(500).json({ message: 'Error deleting trip', error: err.message });
    }
};

module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAdd,
    tripsUpdate,
    tripsDelete
};
