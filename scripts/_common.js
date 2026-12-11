// Script-уудын нийтлэг тохиргоо
require("dotenv").config();
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const { MONGODB_URI } = require("../config/db");

// JSON файл ↔ collection ↔ Mongoose model
const RESOURCES = [
    { file: "students.json", collection: "students", model: require("../models/Student") },
    { file: "courses.json", collection: "courses", model: require("../models/Course") },
    { file: "teachers.json", collection: "teachers", model: require("../models/Teacher") },
    { file: "departments.json", collection: "departments", model: require("../models/Department") }
];

const readJson = (file) =>
    JSON.parse(fs.readFileSync(path.join(__dirname, "..", "data", file), "utf8"));

async function connect() {
    await mongoose.connect(MONGODB_URI);
    console.log(`Холбогдлоо: ${MONGODB_URI}\n`);
}

module.exports = { RESOURCES, readJson, connect, mongoose, MONGODB_URI };
