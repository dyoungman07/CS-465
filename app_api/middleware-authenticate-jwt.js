const { verifyToken } = require('./utils-jwt');

// Only requests with a valid JWT can change trip data.
function authenticateJWT(req, res, next) {
    const authorization = req.get('Authorization') || '';
    const match = authorization.match(/^Bearer\s+(.+)$/i);

    if (!match) {
        return res.status(401).json({ message: 'Please log in to make this change.' });
    }

    try {
        req.user = verifyToken(match[1]);
        return next();
    } catch (error) {
        return res.status(401).json({ message: 'Your login has expired. Please log in again.' });
    }
}

module.exports = authenticateJWT;
