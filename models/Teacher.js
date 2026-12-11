const mongoose = require("mongoose");

const teacherSchema = new mongoose.Schema({
    id: { type: Number, required: true, unique: true, min: 1 },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    departmentId: { type: Number, min: 1 }
}, { timestamps: true });

module.exports = mongoose.model("Teacher", teacherSchema);
