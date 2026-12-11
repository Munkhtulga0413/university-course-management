const express = require("express");
const router = express.Router();

const { authenticateToken } = require("../middlewares/auth");
const { authorizeRoles } = require("../middlewares/authorize");
const { validateCourse, validateCoursePatch } = require("../middlewares/validateCourse");

const {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    patchCourse,
    deleteCourse,
    getCourseTeacher,
    getCourseRoom,
    getCourseDepartment
} = require("../controllers/courseController");

// Жагсаалт харах — нийтэд нээлттэй (хайлт, pagination)
router.get("/", getAllCourses);
router.get("/:id", getCourseById);

// Дараалал: authenticateToken → authorizeRoles → validate → controller
router.post("/", authenticateToken, authorizeRoles("admin", "teacher"), validateCourse, createCourse);
router.put("/:id", authenticateToken, authorizeRoles("admin", "teacher"), validateCourse, updateCourse);
router.patch("/:id", authenticateToken, authorizeRoles("admin", "teacher"), validateCoursePatch, patchCourse);
router.delete("/:id", authenticateToken, authorizeRoles("admin"), deleteCourse);

// Relationship
router.get("/:id/teacher", authenticateToken, getCourseTeacher);
router.get("/:id/room", authenticateToken, getCourseRoom);
router.get("/:id/department", authenticateToken, getCourseDepartment);

module.exports = router;
