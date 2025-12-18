const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
    // BYPASSED AUTHENTICATION: Always logged in as Admin
    req.user = {
        id: 1,
        username: 'admin',
        role: 'admin',
        name: 'Admin User'
    };
    next();
};

const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        // BYPASSED Authorization: Always allow
        next();
    };
};

module.exports = { authenticateToken, authorizeRoles };
