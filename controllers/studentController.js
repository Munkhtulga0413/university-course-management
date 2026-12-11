const Student = require("../models/Student");

// Хариунд гаргах талбарууд (_id, __v, timestamps-ийг нуух бол энд тохируулна)
const PUBLIC_FIELDS = "id code firstName lastName email createdAt updatedAt";

// Хайлтын текстэд regex-ийн тусгай тэмдэгт орвол хамгаалах
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// GET /api/students — ?search= ?page= ?limit=
async function getAllStudents(req, res, next) {
    try {
        const { search, page, limit } = req.query;
        const filter = {};

        // Нэмэлт 2: firstName, lastName, code талбарт хайх
        if (search && search.trim()) {
            const rx = new RegExp(escapeRegex(search.trim()), "i");
            filter.$or = [{ firstName: rx }, { lastName: rx }, { code: rx }];
        }

        // Нэмэлт 3: pagination (page өгсөн үед)
        if (page) {
            const p = Math.max(1, parseInt(page, 10) || 1);
            const l = Math.min(100, Math.max(1, parseInt(limit, 10) || 5));
            const [students, total] = await Promise.all([
                Student.find(filter, PUBLIC_FIELDS).sort({ id: 1 }).skip((p - 1) * l).limit(l),
                Student.countDocuments(filter)
            ]);
            return res.json({
                success: true,
                data: students,
                pagination: { page: p, limit: l, total, pages: Math.ceil(total / l) }
            });
        }

        const students = await Student.find(filter, PUBLIC_FIELDS).sort({ id: 1 });
        res.json({ success: true, data: students });
    } catch (err) { next(err); }
}

// GET /api/students/:id — id-г validateIdParam шалгасан
async function getStudentById(req, res, next) {
    try {
        const student = await Student.findOne({ id: Number(req.params.id) }, PUBLIC_FIELDS);
        if (!student) {
            return res.status(404).json({ success: false, message: "Оюутан олдсонгүй" });
        }
        res.json({ success: true, data: student });
    } catch (err) { next(err); }
}

// POST /api/students — id-г сервер үүсгэнэ (хамгийн их id + 1)
// Сургалтын хувилбар: зэрэгцээ хүсэлтэд atomic counter хэрэгтэй
async function createStudent(req, res, next) {
    try {
        const last = await Student.findOne().sort({ id: -1 });
        const nextId = last ? last.id + 1 : 1;

        const student = await Student.create({
            id: nextId,
            code: req.body.code,
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            email: req.body.email
        });

        res.status(201).json({ success: true, data: student });
    } catch (err) { next(err); }
}

// PUT /api/students/:id — бүх талбарыг солино
async function updateStudent(req, res, next) {
    try {
        const student = await Student.findOneAndUpdate(
            { id: Number(req.params.id) },
            {
                code: req.body.code,
                firstName: req.body.firstName,
                lastName: req.body.lastName,
                email: req.body.email
            },
            { new: true, runValidators: true }
        );
        if (!student) {
            return res.status(404).json({ success: false, message: "Оюутан олдсонгүй" });
        }
        res.json({ success: true, data: student });
    } catch (err) { next(err); }
}

// PATCH /api/students/:id — зөвхөн ирсэн талбарыг өөрчилнө
async function patchStudent(req, res, next) {
    try {
        const update = {};
        for (const key of ["code", "firstName", "lastName", "email"]) {
            if (req.body[key] !== undefined) update[key] = req.body[key];
        }

        const student = await Student.findOneAndUpdate(
            { id: Number(req.params.id) },
            update,
            { new: true, runValidators: true }
        );
        if (!student) {
            return res.status(404).json({ success: false, message: "Оюутан олдсонгүй" });
        }
        res.json({ success: true, data: student });
    } catch (err) { next(err); }
}

// DELETE /api/students/:id
async function deleteStudent(req, res, next) {
    try {
        const student = await Student.findOneAndDelete({ id: Number(req.params.id) });
        if (!student) {
            return res.status(404).json({ success: false, message: "Оюутан олдсонгүй" });
        }
        res.json({ success: true, message: "Оюутан устгагдлаа" });
    } catch (err) { next(err); }
}

module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    patchStudent,
    deleteStudent
};
