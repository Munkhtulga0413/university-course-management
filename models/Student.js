const mongoose = require("mongoose");

// _id (ObjectId) — MongoDB автоматаар үүсгэнэ
// id (Number)   — API-ийн id, хуучин JSON-той нийцтэй байлгахын тулд тусад нь хадгална
const studentSchema = new mongoose.Schema({
    id: { type: Number, required: true, unique: true, min: 1 },
    code: { type: String, required: true, unique: true, trim: true },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true }
}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);
