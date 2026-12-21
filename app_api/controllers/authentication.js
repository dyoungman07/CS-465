const User = require('../models/user');

// Create a user for the admin application. This endpoint can be tested in Postman.
const register = async (req, res) => {
    const name = String(req.body.name || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = req.body.password;

    if (!name || !email || typeof password !== 'string' || password.length < 8) {
        return res.status(400).json({
            message: 'Name, email, and a password of at least 8 characters are required.'
        });
    }

    try {
        const existingUser = await User.findOne({ email }).exec();
        if (existingUser) {
            return res.status(409).json({ message: 'A user with this email already exists.' });
        }

        const user = new User({ name, email });
        user.setPassword(password);
        await user.save();

        return res.status(201).json({ token: user.generateJWT() });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: 'A user with this email already exists.' });
        }
        return res.status(500).json({ message: 'Unable to register the user.' });
    }
};

// Check a user's password and return a JWT when it is correct.
const login = async (req, res) => {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = req.body.password;

    if (!email || typeof password !== 'string' || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
    }

    try {
        const user = await User.findOne({ email })
            .select('+passwordHash +passwordSalt')
            .exec();

        if (!user || !user.validPassword(password)) {
            return res.status(401).json({ message: 'Email or password is incorrect.' });
        }

        return res.status(200).json({ token: user.generateJWT() });
    } catch (error) {
        return res.status(500).json({ message: 'Unable to log in.' });
    }
};

module.exports = { register, login };
