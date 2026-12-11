const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config/jwt");

// Даалгавар 2.1: JWT-ээр хэрэглэгчийг баталгаажуулах (Authentication)
function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            message: "Authentication required"
        });
    }

    const token = authHeader.slice(7);

    try {
        const payload = jwt.verify(token, JWT_SECRET);

        req.user = {
            id: payload.sub ?? payload.id,
            username: payload.username,
            role: payload.role
        };

        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
}

module.exports = { authenticateToken };
