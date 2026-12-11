const fs = require("fs");
const path = require("path");

const DATA_DIR = path.join(__dirname, "../data");
const COURSES_FILE = path.join(DATA_DIR, "courses.json");

// data хавтаснаас JSON унших
const readJson = (fileName) =>
    JSON.parse(fs.readFileSync(path.join(DATA_DIR, fileName), "utf8"));

const loadCourses = () => readJson("courses.json");

const saveCourses = (courses) =>
    fs.writeFileSync(COURSES_FILE, JSON.stringify(courses, null, 4), "utf8");

// Олдоогүй үед errorHandler руу дамжуулах алдаа
const notFoundError = (message) => {
    const error = new Error(message);
    error.statusCode = 404;
    return error;
};

// GET /api/courses — ?code= ?credits= ?search= ?page= ?limit=
const getAllCourses = (req, res) => {
    const { code, credits, search, page, limit } = req.query;
    let result = loadCourses();

    if (credits) {
        result = result.filter((c) => c.credits === Number(credits));
    }

    if (code) {
        result = result.filter(
            (c) => c.code && c.code.toLowerCase() === code.trim().toLowerCase()
        );
    }

    if (search) {
        const q = search.trim().toLowerCase();
        result = result.filter((c) => (c.name || "").toLowerCase().includes(q));
    }

    // Pagination: page өгөгдсөн үед л хуудаслана, нийт тоог header-т буцаана
    if (page) {
        const p = Math.max(1, parseInt(page, 10) || 1);
        const l = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));
        res.set("X-Total-Count", String(result.length));
        result = result.slice((p - 1) * l, p * l);
    }

    res.json(result);
};

// GET /api/courses/:id
const getCourseById = (req, res) => {
    const course = loadCourses().find((c) => c.id === Number(req.params.id));
    if (!course) throw notFoundError("Хичээл олдсонгүй");
    res.json(course);
};

// POST /api/courses — өгөгдлийг validateCourse аль хэдийн шалгасан
const createCourse = (req, res) => {
    const courses = loadCourses();
    const { code, name, credits, departmentId, teacherId, roomId } = req.body;

    const newCourse = {
        id: courses.length > 0 ? Math.max(...courses.map((c) => c.id)) + 1 : 1,
        code: code.trim(),
        name: name.trim(),
        credits,
        departmentId,
        teacherId,
        roomId
    };

    courses.push(newCourse);
    saveCourses(courses);

    res.status(201).json({
        message: "Хичээл амжилттай нэмэгдлээ",
        course: newCourse
    });
};

// PUT /api/courses/:id — бүх үндсэн талбарыг солино
const updateCourse = (req, res) => {
    const courses = loadCourses();
    const course = courses.find((c) => c.id === Number(req.params.id));
    if (!course) throw notFoundError("Хичээл олдсонгүй");

    const { code, name, credits, departmentId, teacherId, roomId } = req.body;
    course.code = code.trim();
    course.name = name.trim();
    course.credits = credits;
    if (departmentId !== undefined) course.departmentId = departmentId;
    if (teacherId !== undefined) course.teacherId = teacherId;
    if (roomId !== undefined) course.roomId = roomId;

    saveCourses(courses);
    res.json({ message: "Хичээл амжилттай шинэчлэгдлээ", course });
};

// PATCH /api/courses/:id — зөвхөн ирсэн талбарыг өөрчилнө
const patchCourse = (req, res) => {
    const courses = loadCourses();
    const course = courses.find((c) => c.id === Number(req.params.id));
    if (!course) throw notFoundError("Хичээл олдсонгүй");

    for (const key of ["code", "name", "credits", "departmentId", "teacherId", "roomId"]) {
        if (req.body[key] !== undefined) {
            course[key] = typeof req.body[key] === "string" ? req.body[key].trim() : req.body[key];
        }
    }

    saveCourses(courses);
    res.json({ message: "Хичээл амжилттай засварлагдлаа", course });
};

// DELETE /api/courses/:id
const deleteCourse = (req, res) => {
    const courses = loadCourses();
    const index = courses.findIndex((c) => c.id === Number(req.params.id));
    if (index === -1) throw notFoundError("Хичээл олдсонгүй");

    const [deletedCourse] = courses.splice(index, 1);
    saveCourses(courses);

    res.json({ message: "Хичээл амжилттай устгагдлаа", course: deletedCourse });
};

// ---------- Relationship ----------
const findRelated = (req, fileName, key, notAssigned) => {
    const course = loadCourses().find((c) => c.id === Number(req.params.id));
    if (!course) throw notFoundError("Хичээл олдсонгүй");

    const item = readJson(fileName).find((x) => x.id === course[key]);
    if (!item) throw notFoundError(notAssigned);
    return item;
};

// GET /api/courses/:id/teacher
const getCourseTeacher = (req, res) => {
    res.json(findRelated(req, "teachers.json", "teacherId", "Багш оноогдоогүй"));
};

// GET /api/courses/:id/room
const getCourseRoom = (req, res) => {
    res.json(findRelated(req, "rooms.json", "roomId", "Өрөө оноогдоогүй"));
};

// GET /api/courses/:id/department
const getCourseDepartment = (req, res) => {
    res.json(findRelated(req, "departments.json", "departmentId", "Тэнхим оноогдоогүй"));
};

module.exports = {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    patchCourse,
    deleteCourse,
    getCourseTeacher,
    getCourseRoom,
    getCourseDepartment
};
