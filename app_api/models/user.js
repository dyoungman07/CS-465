const mongoose = require('mongoose');
const crypto = require('crypto');
const { createToken } = require('../utils-jwt');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    passwordSalt: { type: String, required: true, select: false }
});

// Save a salted password hash instead of the original password.
userSchema.methods.setPassword = function(password) {
    this.passwordSalt = crypto.randomBytes(16).toString('hex');
    this.passwordHash = crypto.pbkdf2Sync(
        password,
        this.passwordSalt,
        310000,
        64,
        'sha512'
    ).toString('hex');
};

userSchema.methods.validPassword = function(password) {
    const submittedHash = crypto.pbkdf2Sync(
        password,
        this.passwordSalt,
        310000,
        64,
        'sha512'
    );
    const savedHash = Buffer.from(this.passwordHash, 'hex');

    return savedHash.length === submittedHash.length &&
        crypto.timingSafeEqual(savedHash, submittedHash);
};

userSchema.methods.generateJWT = function() {
    return createToken(this);
};

module.exports = mongoose.models.User || mongoose.model('User', userSchema);
