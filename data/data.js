const bcrypt = require("bcryptjs");

const departments = require("./departments.json");
const teachers    = require("./teachers.json");
const rooms       = require("./rooms.json");
const courses     = require("./courses.json");
const students    = require("./students.json");

let users = [
    { id: 1, username: "admin",   passwordHash: bcrypt.hashSync("admin123", 10),   role: "admin" },
    { id: 2, username: "teacher", passwordHash: bcrypt.hashSync("teacher123", 10), role: "teacher" },
    { id: 3, username: "student", passwordHash: bcrypt.hashSync("student123", 10), role: "student" }
];


module.exports = {
    departments,
    teachers,
    rooms,
    courses,
    students,
    users
};