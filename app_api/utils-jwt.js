const crypto = require('crypto');

// Use a random local key unless the environment provides its own secret.
const JWT_SECRET = process.env.JWT_SECRET || crypto.randomBytes(32).toString('hex');
const TOKEN_LIFETIME = 60 * 60;

function createToken(user) {
    const now = Math.floor(Date.now() / 1000);
    const header = { alg: 'HS256', typ: 'JWT' };
    const payload = {
        id: user._id.toString(),
        email: user.email,
        iat: now,
        exp: now + TOKEN_LIFETIME
    };

    const encodedHeader = Buffer.from(JSON.stringify(header)).toString('base64url');
    const encodedPayload = Buffer.from(JSON.stringify(payload)).toString('base64url');
    const unsignedToken = `${encodedHeader}.${encodedPayload}`;
    const signature = crypto.createHmac('sha256', JWT_SECRET)
        .update(unsignedToken)
        .digest('base64url');

    return `${unsignedToken}.${signature}`;
}

function verifyToken(token) {
    if (typeof token !== 'string') {
        throw new Error('Token is required.');
    }

    const parts = token.split('.');
    if (parts.length !== 3 || parts.some(part => !part)) {
        throw new Error('Invalid token.');
    }

    const unsignedToken = `${parts[0]}.${parts[1]}`;
    const expectedSignature = crypto.createHmac('sha256', JWT_SECRET)
        .update(unsignedToken)
        .digest();
    const suppliedSignature = Buffer.from(parts[2], 'base64url');

    if (suppliedSignature.length !== expectedSignature.length ||
        !crypto.timingSafeEqual(suppliedSignature, expectedSignature)) {
        throw new Error('Invalid token signature.');
    }

    const header = JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8'));
    const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));

    if (header.alg !== 'HS256' || typeof payload.exp !== 'number' ||
        payload.exp <= Math.floor(Date.now() / 1000)) {
        throw new Error('Token is invalid or expired.');
    }

    return payload;
}

module.exports = { createToken, verifyToken };
