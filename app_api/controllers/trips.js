const Trip = require('../models/travlr');

// GET: /api/trips - Returns all trips
const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find({}).exec();

        if (!trips || trips.length === 0) {
            return res.status(404).json({
                message: 'No trips found'
            });
        }

        return res.status(200).json(trips);

    } catch (err) {
        return res.status(500).json({
            message: 'Error retrieving trips',
            error: err.message
        });
    }
};

// GET: /api/trips/:tripCode - Returns one trip by code
const tripsFindByCode = async (req, res) => {
    try {
        const trips = await Trip.find({
            code: req.params.tripCode
        }).exec();

        if (!trips || trips.length === 0) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json(trips[0]);

    } catch (err) {
        return res.status(500).json({
            message: 'Error retrieving trip',
            error: err.message
        });
    }
};

module.exports = {
    tripsList,
    tripsFindByCode
};