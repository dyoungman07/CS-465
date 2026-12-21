const mongoose = require('./db');
const Trip = require('./travlr');
const fs = require('fs');

const trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

// empty the collection and insert new data
const seedDB = async () => {
    await Trip.deleteMany({});
    await Trip.insertMany(trips);
};

// Close the connection and exit
seedDB().then(async () => {
    await mongoose.connection.close();
    process.exit();
});