
// server/src/middleware/adminMiddleware.js
// Checks whether the authenticated user currently has administrator privileges.

const db = require('../config/firebase');

const authorizeAdmin = async (req, res, next) => {
    try {
        // Get the user ID from the verified JWT
        const userId = req.user.userId;

        // Retrieve the current user record from Firestore
        const userDocument = await db
            .collection('users')
            .doc(userId)
            .get();

        // Check that the user exists
        if (!userDocument.exists) {
            return res.status(403).json({
                error: 'Access denied. User not found.'
            });
        }

        // Check the current administrator status
        const user = userDocument.data();

        if (user.isAdmin !== true) {
            return res.status(403).json({
                error: 'Access denied. Admin privileges required.'
            });
        }

        // Allow the request to continue
        next();

    } catch (error) {
        console.error('Admin authorisation error:', error);

        return res.status(500).json({
            error: 'Unable to verify administrator permissions.'
        });
    }
};

module.exports = authorizeAdmin;
