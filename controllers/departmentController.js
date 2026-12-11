const fs = require("fs");
const path = require("path");
const { departments, teachers } = require("../data/data");

// GET - Бүх Department авах
const getAllDepartments = (req, res) => {
    res.json(departments);
};

// GET - ID-аар Department авах
const getDepartmentById = (req, res) => {
    const id = Number(req.params.id);

    const department = departments.find(d => d.id === id);

    if (!department) {
        return res.status(404).json({
            message: "Department олдсонгүй"
        });
    }

    res.json(department);
};

// GET - Department-ийн бүх багш авах
const getDepartmentTeachers = (req, res) => {
    const id = Number(req.params.id);

    const department = departments.find(d => d.id === id);

    if (!department) {
        return res.status(404).json({
            message: "Department олдсонгүй"
        });
    }

    const result = teachers.filter(
        teacher => teacher.departmentId === id
    );

    res.json(result);
};
// GET - Department-ийн бүх хичээл авах
const getDepartmentCourses = (req, res) => {
    const id = Number(req.params.id);

    const department = departments.find(d => d.id === id);

    if (!department) {
        return res.status(404).json({
            message: "Department олдсонгүй"
        });
    }

    const courses = JSON.parse(
        fs.readFileSync(path.join(__dirname, "../data/courses.json"), "utf8")
    );

    const result = courses.filter(c => c.departmentId === id);

    res.json(result);
};

// POST - Department нэмэх
const createDepartment = (req, res) => {
    const { code, name } = req.body;

    if (!code || !name) {
        return res.status(400).json({
            message: "Бүх талбарыг бөглөнө үү"
        });
    }

    const newDepartment = {
        id: departments.length > 0
            ? Math.max(...departments.map(d => d.id)) + 1
            : 1,
        code,
        name
    };

    departments.push(newDepartment);

    res.status(201).json({
        message: "Department амжилттай нэмэгдлээ",
        department: newDepartment
    });
};

// PUT - Department бүрэн шинэчлэх
const updateDepartment = (req, res) => {
    const id = Number(req.params.id);

    const department = departments.find(d => d.id === id);

    if (!department) {
        return res.status(404).json({
            message: "Department олдсонгүй"
        });
    }

    const { code, name } = req.body;

    if (!code || !name) {
        return res.status(400).json({
            message: "Бүх талбарыг бөглөнө үү"
        });
    }

    department.code = code;
    department.name = name;

    res.json({
        message: "Department амжилттай шинэчлэгдлээ",
        department
    });
};

// PATCH - Department хэсэгчлэн шинэчлэх
const patchDepartment = (req, res) => {
    const id = Number(req.params.id);

    const department = departments.find(d => d.id === id);

    if (!department) {
        return res.status(404).json({
            message: "Department олдсонгүй"
        });
    }

    const { code, name } = req.body;

    if (code === undefined && name === undefined) {
        return res.status(400).json({
            message: "Шинэчлэх мэдээллээ оруулна уу"
        });
    }

    if (code !== undefined) department.code = code;
    if (name !== undefined) department.name = name;

    res.json({
        message: "Department амжилттай засварлагдлаа",
        department
    });
};

// DELETE - Department устгах
const deleteDepartment = (req, res) => {
    const id = Number(req.params.id);

    const departmentIndex = departments.findIndex(d => d.id === id);

    if (departmentIndex === -1) {
        return res.status(404).json({
            message: "Department олдсонгүй"
        });
    }

    const deletedDepartment = departments.splice(departmentIndex, 1)[0];

    res.json({
        message: "Department амжилттай устгагдлаа",
        department: deletedDepartment
    });
};

module.exports = {
    getAllDepartments,
    getDepartmentById,
    createDepartment,
    updateDepartment,
    patchDepartment,
    deleteDepartment,
    getDepartmentTeachers,
    getDepartmentCourses
};
