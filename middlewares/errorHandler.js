// Алдааг нэг цэгт боловсруулах

// Бүртгэгдээгүй endpoint (бүх route-ийн дараа)
function notFound(req, res, next) {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.method} ${req.originalUrl}`
    });
}

// Express error middleware — 4 параметртэй, хамгийн сүүлд бүртгэнэ
function errorHandler(err, req, res, next) {
    // express.json() буруу JSON уншвал
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ success: false, message: "Invalid JSON body" });
    }

    // MongoDB: давхардсан unique утга (code, email, id) → 409 Conflict
    if (err.code === 11000) {
        const field = Object.keys(err.keyValue || err.keyPattern || {})[0] || "талбар";
        return res.status(409).json({
            success: false,
            message: `${field} давхардсан байна`,
            field,
            value: err.keyValue ? err.keyValue[field] : undefined
        });
    }

    // Mongoose schema validation (required, min, ...) → 400
    if (err.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: Object.values(err.errors).map((e) => ({ field: e.path, message: e.message }))
        });
    }

    // Буруу төрлийн утга (жишээ нь Number талбарт "abc") → 400
    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: `${err.path} талбарын утга буруу байна`
        });
    }

    console.error(err.stack || err);

    const statusCode = err.statusCode || err.status || 500;

    // 500 үед дотоод мэдээлэл (stack, файлын зам) клиентэд буцаахгүй
    res.status(statusCode).json({
        success: false,
        message: statusCode === 500 ? "Internal server error" : err.message
    });
}

module.exports = { errorHandler, notFound };
