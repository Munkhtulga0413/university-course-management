const fs = require("fs");
const path = require("path");
const { rooms } = require("../data/data");

// GET - Бүх room авах (+ ?building=2 шүүлт)
const getAllRooms = (req, res) => {
    const { building, minCapacity } = req.query;

    let result = rooms;

    if (building) {
        result = result.filter(r => r.building === building);
    }

    if (minCapacity) {
        result = result.filter(r => r.capacity >= Number(minCapacity));
    }

    res.json(result);
};

// GET - ID-аар room авах
const getRoomById = (req, res) => {
    const id = Number(req.params.id);
    const room = rooms.find(r => r.id === id);

    if (!room) {
        return res.status(404).json({ message: "Room олдсонгүй" });
    }

    res.json(room);
};

// POST - Room нэмэх
const createRoom = (req, res) => {
    const { code, building, capacity } = req.body;

    if (!code || !building || capacity === undefined) {
        return res.status(400).json({ message: "Бүх талбарыг бөглөнө үү" });
    }

    const newRoom = {
        id: rooms.length > 0 ? Math.max(...rooms.map(r => r.id)) + 1 : 1,
        code,
        building,
        capacity
    };

    rooms.push(newRoom);

    res.status(201).json({
        message: "Room амжилттай нэмэгдлээ",
        room: newRoom
    });
};

// PUT - Room бүрэн шинэчлэх
const updateRoom = (req, res) => {
    const id = Number(req.params.id);
    const room = rooms.find(r => r.id === id);

    if (!room) {
        return res.status(404).json({ message: "Room олдсонгүй" });
    }

    const { code, building, capacity } = req.body;

    if (!code || !building || capacity === undefined) {
        return res.status(400).json({ message: "Бүх талбарыг бөглөнө үү" });
    }

    room.code = code;
    room.building = building;
    room.capacity = capacity;

    res.json({ message: "Room амжилттай шинэчлэгдлээ", room });
};

// PATCH - Room хэсэгчлэн шинэчлэх
const patchRoom = (req, res) => {
    const id = Number(req.params.id);
    const room = rooms.find(r => r.id === id);

    if (!room) {
        return res.status(404).json({ message: "Room олдсонгүй" });
    }

    const { code, building, capacity } = req.body;

    if (code === undefined && building === undefined && capacity === undefined) {
        return res.status(400).json({ message: "Шинэчлэх мэдээллээ оруулна уу" });
    }

    if (code !== undefined) room.code = code;
    if (building !== undefined) room.building = building;
    if (capacity !== undefined) room.capacity = capacity;

    res.json({ message: "Room амжилттай засварлагдлаа", room });
};

// DELETE - Room устгах
const deleteRoom = (req, res) => {
    const id = Number(req.params.id);
    const index = rooms.findIndex(r => r.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Room олдсонгүй" });
    }

    const deletedRoom = rooms.splice(index, 1)[0];

    res.json({ message: "Room амжилттай устгагдлаа", room: deletedRoom });
};
// GET /rooms/:id/courses - Тухайн өрөөнд орох хичээлүүд
const getRoomCourses = (req, res) => {
    const id = Number(req.params.id);
    const room = rooms.find(r => r.id === id);

    if (!room) {
        return res.status(404).json({ message: "Room олдсонгүй" });
    }

    const courses = JSON.parse(
        fs.readFileSync(path.join(__dirname, "../data/courses.json"), "utf8")
    );

    res.json(courses.filter(c => c.roomId === id));
};

module.exports = {
    getAllRooms,
    getRoomById,
    createRoom,
    updateRoom,
    patchRoom,
    deleteRoom,
    getRoomCourses
};