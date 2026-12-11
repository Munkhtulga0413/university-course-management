const express = require("express");
const router = express.Router();

const { authenticateToken } = require("../middlewares/auth");
const { authorizeRoles } = require("../middlewares/authorize");
const { validateStudent, validateStudentPatch } = require("../middlewares/validateStudent");
const { validateIdParam } = require("../middlewares/validateId");

const {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    patchStudent,
    deleteStudent
} = require("../controllers/studentController");

// Эрхийн бодлого (Лаб 5–7): жагсаалт харах — бүх нэвтэрсэн хэрэглэгч
router.get("/", authenticateToken, getAllStudents);
router.get("/:id", authenticateToken, validateIdParam, getStudentById);

// Бүртгэх, засах — admin, teacher
router.post("/", authenticateToken, authorizeRoles("admin", "teacher"), validateStudent, createStudent);
router.put("/:id", authenticateToken, authorizeRoles("admin", "teacher"), validateIdParam, validateStudent, updateStudent);
router.patch("/:id", authenticateToken, authorizeRoles("admin", "teacher"), validateIdParam, validateStudentPatch, patchStudent);

// Устгах — зөвхөн admin
router.delete("/:id", authenticateToken, authorizeRoles("admin"), validateIdParam, deleteStudent);

module.exports = router;
