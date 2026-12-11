const fs = require("fs");
const path = require("path");
const { teachers, departments } = require("../data/data");

// GET - Бүх Teacher авах
const getAllTeachers = (req, res) => {
    res.json(teachers);
};

// GET - ID-аар Teacher авах
const getTeacherById = (req, res) => {
    const id = Number(req.params.id);

    const teacher = teachers.find(t => t.id === id);

    if (!teacher) {
        return res.status(404).json({
            message: "Teacher олдсонгүй"
        });
    }

    res.json(teacher);
};

// POST - Teacher нэмэх
const createTeacher = (req, res) => {
    const { firstName, lastName, email, departmentId } = req.body;

    if (!firstName || !lastName || !email || departmentId === undefined) {
        return res.status(400).json({
            message: "Бүх талбарыг бөглөнө үү"
        });
    }

    const department = departments.find(
        d => d.id === Number(departmentId)
    );

    if (!department) {
        return res.status(404).json({
            message: "Department олдсонгүй"
        });
    }

    const newTeacher = {
        id: teachers.length > 0
            ? Math.max(...teachers.map(t => t.id)) + 1
            : 1,
        firstName,
        lastName,
        email,
        departmentId: Number(departmentId)
    };

    teachers.push(newTeacher);

    res.status(201).json({
        message: "Teacher амжилттай нэмэгдлээ",
        teacher: newTeacher
    });
};

// PUT - Teacher бүрэн шинэчлэх
const updateTeacher = (req, res) => {
    const id = Number(req.params.id);

    const teacher = teachers.find(t => t.id === id);

    if (!teacher) {
        return res.status(404).json({
            message: "Teacher олдсонгүй"
        });
    }

    const { firstName, lastName, email, departmentId } = req.body;

    if (!firstName || !lastName || !email || departmentId === undefined) {
        return res.status(400).json({
            message: "Бүх талбарыг бөглөнө үү"
        });
    }

    const department = departments.find(
        d => d.id === Number(departmentId)
    );

    if (!department) {
        return res.status(404).json({
            message: "Department олдсонгүй"
        });
    }

    teacher.firstName = firstName;
    teacher.lastName = lastName;
    teacher.email = email;
    teacher.departmentId = Number(departmentId);

    res.json({
        message: "Teacher амжилттай шинэчлэгдлээ",
        teacher
    });
};

// PATCH - Teacher хэсэгчлэн шинэчлэх
const patchTeacher = (req, res) => {
    const id = Number(req.params.id);

    const teacher = teachers.find(t => t.id === id);

    if (!teacher) {
        return res.status(404).json({
            message: "Teacher олдсонгүй"
        });
    }

    const { firstName, lastName, email, departmentId } = req.body;

    if (
        firstName === undefined &&
        lastName === undefined &&
        email === undefined &&
        departmentId === undefined
    ) {
        return res.status(400).json({
            message: "Шинэчлэх мэдээллээ оруулна уу"
        });
    }

    if (departmentId !== undefined) {
        const department = departments.find(
            d => d.id === Number(departmentId)
        );

        if (!department) {
            return res.status(404).json({
                message: "Department олдсонгүй"
            });
        }

        teacher.departmentId = Number(departmentId);
    }

    if (firstName !== undefined) teacher.firstName = firstName;
    if (lastName !== undefined) teacher.lastName = lastName;
    if (email !== undefined) teacher.email = email;

    res.json({
        message: "Teacher амжилттай засварлагдлаа",
        teacher
    });
};

// DELETE - Teacher устгах
const deleteTeacher = (req, res) => {
    const id = Number(req.params.id);

    const teacherIndex = teachers.findIndex(t => t.id === id);

    if (teacherIndex === -1) {
        return res.status(404).json({
            message: "Teacher олдсонгүй"
        });
    }

    const deletedTeacher = teachers.splice(teacherIndex, 1)[0];

    res.json({
        message: "Teacher амжилттай устгагдлаа",
        teacher: deletedTeacher
    });
};

// GET /teachers/:id/courses - Багшийн заадаг хичээлүүд
const getTeacherCourses = (req, res) => {
    const id = Number(req.params.id);
    const teacher = teachers.find(t => t.id === id);

    if (!teacher) {
        return res.status(404).json({ message: "Багш олдсонгүй" });
    }

    const courses = JSON.parse(
        fs.readFileSync(path.join(__dirname, "../data/courses.json"), "utf8")
    );

    res.json(courses.filter(c => c.teacherId === id));
};

module.exports = {
    getAllTeachers,
    getTeacherById,
    createTeacher,
    updateTeacher,
    patchTeacher,
    deleteTeacher,
    getTeacherCourses
};