const mongoose = require("mongoose");

const departmentSchema = new mongoose.Schema({
    id: { type: Number, required: true, unique: true, min: 1 },
    code: { type: String, required: true, unique: true, trim: true, uppercase: true },
    name: { type: String, required: true, trim: true }
}, { timestamps: true });

module.exports = mongoose.model("Department", departmentSchema);
