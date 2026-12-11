const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { users } = require("../data/data");

const { JWT_SECRET } = require("../config/jwt");

// passwordHash-ийг хариунаас хасах туслах функц
const toPublicUser = (user) => ({
    id: user.id,
    username: user.username,
    role: user.role
});

// POST /auth/register
const register = async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: "Нэвтрэх нэр, нууц үгээ оруулна уу" });
    }

    if (password.length < 6) {
        return res.status(400).json({ message: "Нууц үг хамгийн багадаа 6 тэмдэгт байна" });
    }

    const exists = users.some(
        u => u.username.toLowerCase() === username.toLowerCase()
    );
    if (exists) {
        return res.status(409).json({ message: "Энэ нэвтрэх нэр бүртгэлтэй байна" });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        username,
        passwordHash,
        role: "student"
    };

    users.push(newUser);

    res.status(201).json({
        message: "Амжилттай бүртгэгдлээ",
        user: toPublicUser(newUser)
    });
};

// POST /auth/login
const login = async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: "Нэвтрэх нэр, нууц үгээ оруулна уу" });
    }

    const user = users.find(u => u.username === username);

    // Хэрэглэгч байхгүй, нууц үг буруу хоёр тохиолдолд ижил хариу өгнө
    const valid = user && await bcrypt.compare(password, user.passwordHash);

    if (!valid) {
        return res.status(401).json({ message: "Нэвтрэх нэр эсвэл нууц үг буруу байна" });
    }

    const token = jwt.sign(
        { sub: user.id, id: user.id, username: user.username, role: user.role },
        JWT_SECRET,
        { expiresIn: "1h" }
    );

    res.json({ token, user: toPublicUser(user) });
};
const me = (req, res) => {
    res.json({ user: req.user });
};

module.exports = { register, login, me };

