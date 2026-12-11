// Даалгавар 3: Course-ийн оролтын өгөгдлийг controller-оос өмнө шалгах
// Төслийн Course model: code, name, credits (+ departmentId, teacherId, roomId)

const isNonEmptyString = (v) => typeof v === "string" && v.trim() !== "";
const isPositiveInt = (v) => Number.isInteger(v) && v > 0;

// Талбар тус бүрийг шалгаж алдааны жагсаалт буцаана
function checkFields(body, { partial }) {
    const errors = [];
    const has = (key) => body[key] !== undefined;

    if (!partial || has("code")) {
        if (!isNonEmptyString(body.code)) {
            errors.push({ field: "code", message: "code талбар хоосон биш текст байх ёстой" });
        } else if (body.code.trim().length > 20) {
            errors.push({ field: "code", message: "code 20 тэмдэгтээс урт байж болохгүй" });
        }
    }

    if (!partial || has("name")) {
        if (!isNonEmptyString(body.name)) {
            errors.push({ field: "name", message: "name талбар хоосон биш текст байх ёстой" });
        }
    }

    if (!partial || has("credits")) {
        if (!isPositiveInt(body.credits)) {
            errors.push({ field: "credits", message: "credits эерэг бүхэл тоо байх ёстой" });
        } else if (body.credits > 10) {
            errors.push({ field: "credits", message: "credits 10-аас их байж болохгүй" });
        }
    }

    // Холбоос талбарууд заавал биш, харин ирсэн бол эерэг бүхэл тоо байна
    for (const key of ["departmentId", "teacherId", "roomId"]) {
        if (has(key) && !isPositiveInt(body[key])) {
            errors.push({ field: key, message: `${key} эерэг бүхэл тоо байх ёстой` });
        }
    }

    return errors;
}

function respond(errors, res, next) {
    if (errors.length > 0) {
        return res.status(400).json({
            message: "Validation failed",
            errors
        });
    }
    next();
}

// POST, PUT: бүх үндсэн талбар заавал
function validateCourse(req, res, next) {
    respond(checkFields(req.body || {}, { partial: false }), res, next);
}

// PATCH: зөвхөн ирсэн талбаруудыг шалгана, гэхдээ ядаж нэг талбар байх ёстой
function validateCoursePatch(req, res, next) {
    const body = req.body || {};
    const allowed = ["code", "name", "credits", "departmentId", "teacherId", "roomId"];
    if (!allowed.some((k) => body[k] !== undefined)) {
        return res.status(400).json({
            message: "Validation failed",
            errors: [{ field: "body", message: "Шинэчлэх талбар алга" }]
        });
    }
    respond(checkFields(body, { partial: true }), res, next);
}

module.exports = { validateCourse, validateCoursePatch };
