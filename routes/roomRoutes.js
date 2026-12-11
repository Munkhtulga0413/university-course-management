const express = require("express");
const router = express.Router();
const { authenticateToken } = require("../middlewares/auth");
const { authorizeRoles } = require("../middlewares/authorize");

const {
    getAllRooms,
    getRoomById,
    createRoom,
    updateRoom,
    patchRoom,
    deleteRoom,
    getRoomCourses
} = require("../controllers/roomController");

// Нэвтэрсэн хэрэглэгч
router.get("/", authenticateToken, getAllRooms);
router.get("/:id", authenticateToken, getRoomById);
router.get("/:id/courses", authenticateToken, getRoomCourses);

// Зөвхөн admin
router.post("/", authenticateToken, authorizeRoles("admin"), createRoom);
router.put("/:id", authenticateToken, authorizeRoles("admin"), updateRoom);
router.patch("/:id", authenticateToken, authorizeRoles("admin"), patchRoom);
router.delete("/:id", authenticateToken, authorizeRoles("admin"), deleteRoom);

module.exports = router;