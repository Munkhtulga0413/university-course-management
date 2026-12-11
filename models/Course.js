const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
    id: { type: Number, required: true, unique: true, min: 1 },
    code: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    credits: { type: Number, required: true, min: 1, max: 10 },
    departmentId: { type: Number, min: 1 },
    teacherId: { type: Number, min: 1 },
    roomId: { type: Number, min: 1 }
}, { timestamps: true });

module.exports = mongoose.model("Course", courseSchema);
