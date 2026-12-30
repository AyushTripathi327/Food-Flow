
function customerMiddleware(req, res, next) {

    if (req.user.role !== "CUSTOMER") {
        return res.status(403).json({
            message: "Access denied. Customer only."
        });
    }

    next();
}

export default customerMiddleware;
