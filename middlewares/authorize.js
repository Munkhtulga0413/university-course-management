// Даалгавар 2.2: role-оор эрх шалгах (Authorization)
function authorizeRoles(...allowedRoles) {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
            success: false,
                message: "Authentication required"
            });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: "Permission denied"
            });
        }

        next();
    };
}

module.exports = { authorizeRoles };
