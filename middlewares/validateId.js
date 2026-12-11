// :id параметр эерэг бүхэл тоо эсэхийг шалгана (GET /api/students/abc → 400)
function validateIdParam(req, res, next) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: "ID эерэг бүхэл тоо байх ёстой"
        });
    }
    next();
}

module.exports = { validateIdParam };
