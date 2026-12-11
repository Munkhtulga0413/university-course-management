const express = require("express");
const router = express.Router();
const { authenticateToken } = require("../middlewares/auth");
const { authorizeRoles } = require("../middlewares/authorize");

const {
    getAllTeachers,
    getTeacherById,
    createTeacher,
    updateTeacher,
    patchTeacher,
    deleteTeacher,
    getTeacherCourses
} = require("../controllers/teacherController");

// Нэвтэрсэн хэрэглэгч
router.get("/", authenticateToken, getAllTeachers);
router.get("/:id", authenticateToken, getTeacherById);
router.get("/:id/courses", authenticateToken, getTeacherCourses);

// Зөвхөн admin
router.post("/", authenticateToken, authorizeRoles("admin"), createTeacher);
router.put("/:id", authenticateToken, authorizeRoles("admin"), updateTeacher);
router.patch("/:id", authenticateToken, authorizeRoles("admin"), patchTeacher);
router.delete("/:id", authenticateToken, authorizeRoles("admin"), deleteTeacher);

module.exports = router;