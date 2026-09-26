// server/src/middleware/authMiddleware.js
// Checks whether a request contains a valid JWT

const jwt = require('jsonwebtoken');

// Middleware to protect routes that require a logged-in user
const authenticateToken = (req, res, next) => {
    // read authorisation header from the request
    const authHeader = req.headers.authorization;

    if(!authHeader) {
        return res.status(401).json ({
            error: 'Access denied. No token provided.'
        });
    }

    const token = authHeader.split(' ')[1];

    if(!token || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            error: 'Access denied. Invalid token format.'
        });
    }

    try {
        //verify token's signature and expiry using our secret
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // make the verified user's info available to the route
        req.user = decoded;

        // continue to the protected route
        next();
    } catch (error) {
        // return a general error 
        return res.status(401).json({
            error: 'Invalid or expired token.'
        });
    }
};

module.exports = authenticateToken;