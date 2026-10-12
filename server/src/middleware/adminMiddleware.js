// server/src/middleware/adminMiddleware.js
//. checks if the logged-in user has admin permissions
// this middleware assumes authenticateToken has already verified the user's JWT and populated req.user

const authorizeAdmin = (req, res, next) => {
    // check admin status stored in the decoded JWT
    if (req.user.isAdmin !== true) {
        return res.status(403).json({
            error: 'Access denied. Admin privileges required. '
        });
    }

// if admin - allow the request to continue
next();

};

module.exports = authorizeAdmin;