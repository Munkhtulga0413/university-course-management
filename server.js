// .env-ийг хамгийн түрүүнд уншина (JWT_SECRET, PORT, CORS_ORIGINS)
require("dotenv").config();

const path = require("path");
const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const YAML = require("yamljs");

const connectDB = require("./config/db");
const logger = require("./middlewares/logger");
const { errorHandler, notFound } = require("./middlewares/errorHandler");

const studentRoutes = require("./routes/studentRoutes");
const courseRoutes = require("./routes/courseRoutes");
const departmentRoutes = require("./routes/departmentRoutes");
const teacherRoutes = require("./routes/teacherRoutes");
const roomRoutes = require("./routes/roomRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

// 1. CORS — origin-уудыг .env-ээс (dev, production өөр байж болно)
const allowedOrigins = (process.env.CORS_ORIGINS || "http://localhost:3001")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);

app.use(cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    exposedHeaders: ["X-Total-Count"]
}));

// 2. JSON body уншигч
app.use(express.json());

// 3. Logging
app.use(logger);

// 4. Swagger UI — http://localhost:3000/api-docs
const swaggerDocument = YAML.load(path.join(__dirname, "swagger", "openapi.yaml"));
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// 5. Route-ууд (auth, authorize, validation нь route бүр дээр тусдаа)
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/departments", departmentRoutes);
app.use("/api/teachers", teacherRoutes);
app.use("/api/rooms", roomRoutes);

// Health check — Docker, AWS, мониторинг шалгахад
app.get("/api/health", (req, res) => {
    const mongoose = require("mongoose");
    const states = ["disconnected", "connected", "connecting", "disconnecting"];
    res.json({
        status: "ok",
        database: states[mongoose.connection.readyState] || "unknown",
        uptime: Math.round(process.uptime())
    });
});

// Error handler-ийг турших жишээ endpoint
app.get("/api/demo-error", (req, res, next) => {
    const error = new Error("Жишээ серверийн алдаа");
    error.statusCode = 500;
    next(error);
});

// 6. 404 — бүх route-ийн дараа
app.use(notFound);

// 7. Error handler — хамгийн сүүлд
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

// MongoDB холбогдсоны дараа л серверийг асаана
connectDB().then(() => {
    // 0.0.0.0 — container-ийн гаднаас (Docker, EC2) хандах боломжтой байхын тулд
    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Backend: http://localhost:${PORT}`);
        console.log(`Swagger UI: http://localhost:${PORT}/api-docs`);
    });
});
