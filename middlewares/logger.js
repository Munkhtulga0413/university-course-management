// Даалгавар 1: хүсэлт бүрийн method, URL, status code, хугацааг бүртгэнэ
function logger(req, res, next) {
    const startedAt = Date.now();

    // Хариу илгээгдэж дууссаны дараа (status code тодорхой болсон үед) бичнэ
    res.on("finish", () => {
        const elapsed = Date.now() - startedAt;
        console.log(
            `${new Date().toISOString()} ${req.method} ` +
            `${req.originalUrl} ${res.statusCode} ${elapsed}ms`
        );
    });

    next();
}

module.exports = logger;
