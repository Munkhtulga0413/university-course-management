const express = require("express");
const router = express.Router();
const { authenticateToken } = require("../middlewares/auth");
const { authorizeRoles } = require("../middlewares/authorize");

const {
    getAllDepartments,
    getDepartmentById,
    createDepartment,
    updateDepartment,
    patchDepartment,
    deleteDepartment,
    getDepartmentTeachers,
    getDepartmentCourses
} = require("../controllers/departmentController");

// Бүх department авах
router.get("/", getAllDepartments);
// ID-аар нэг department авах
router.get("/:id", getDepartmentById);
// Department-ийн бүх багш авах
router.get("/:id/teachers", authenticateToken, getDepartmentTeachers);
// Шинэ department нэмэх
router.post("/", authenticateToken, authorizeRoles("admin"), createDepartment);
// Department мэдээлэл засварлах
router.put("/:id", authenticateToken, authorizeRoles("admin"), updateDepartment);
// Department зөвхөн code эсвэл name засах
router.patch("/:id", authenticateToken, authorizeRoles("admin"), patchDepartment);
// Department устгах
router.delete("/:id", authenticateToken, authorizeRoles("admin"), deleteDepartment);
// Department-ийн бүх хичээл авах
router.get("/:id/courses", authenticateToken, getDepartmentCourses);

module.exports = router;