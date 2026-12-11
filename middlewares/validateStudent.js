// Оюутны оролтын өгөгдөл шалгах
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CODE = /^ST\d{7}$/; // жишээ нь ST2026099

const rules = {
    code: (v) => typeof v === "string" && CODE.test(v.trim())
        || "code нь ST + 7 оронтой тоо байх ёстой (жишээ нь ST2026099)",
    firstName: (v) => typeof v === "string" && v.trim() !== "" || "firstName талбар шаардлагатай",
    lastName: (v) => typeof v === "string" && v.trim() !== "" || "lastName талбар шаардлагатай",
    email: (v) => typeof v === "string" && EMAIL.test(v.trim()) || "email зөв имэйл хаяг байх ёстой"
};

function check(body, keys) {
    const errors = [];
    for (const key of keys) {
        const result = rules[key](body[key]);
        if (result !== true) errors.push({ field: key, message: result });
    }
    return errors;
}

function send(errors, res, next) {
    if (errors.length > 0) {
        return res.status(400).json({ success: false, message: "Validation failed", errors });
    }
    next();
}

// POST, PUT: бүх талбар заавал. id-г клиент илгээх ёсгүй (сервер үүсгэнэ)
function validateStudent(req, res, next) {
    const body = req.body || {};
    const errors = check(body, Object.keys(rules));
    if (body.id !== undefined) {
        errors.push({ field: "id", message: "id-г сервер үүсгэнэ, илгээх шаардлагагүй" });
    }
    send(errors, res, next);
}

// PATCH: зөвхөн ирсэн талбарууд, ядаж нэг нь байна
function validateStudentPatch(req, res, next) {
    const body = req.body || {};
    const present = Object.keys(rules).filter((k) => body[k] !== undefined);
    if (present.length === 0) {
        return send([{ field: "body", message: "Шинэчлэх талбар алга" }], res, next);
    }
    send(check(body, present), res, next);
}

module.exports = { validateStudent, validateStudentPatch };
