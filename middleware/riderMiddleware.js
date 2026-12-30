function riderMiddleware(req, res, next) {
    if (req.user.role !== "RIDER") {
        return res.status(403).json({
            message: "Access denied. Rider only."
        });
    }

    next();
}

export default riderMiddleware;