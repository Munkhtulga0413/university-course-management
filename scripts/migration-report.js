// Нэмэлт 6: JSON эх өгөгдөл ба MongoDB-ийн зөрүүг харуулах migration report.
//   node scripts/migration-report.js                 → university_course_management
//   node scripts/migration-report.js test_restore    → өөр database-тай харьцуулах
// Үр дүнг reports/migration-report.md файлд хадгална.
const fs = require("fs");
const path = require("path");
const { RESOURCES, readJson, connect, mongoose } = require("./_common");

const dbName = process.argv[2];

(async () => {
    await connect();
    const db = dbName ? mongoose.connection.useDb(dbName).db : mongoose.connection.db;
    const lines = [];
    const out = (s = "") => { console.log(s); lines.push(s); };

    out(`# Migration report — ${db.databaseName}`);
    out(`Огноо: ${new Date().toLocaleString()}`);
    out();
    out("| Collection | JSON файл дахь тоо | MongoDB document | Зөрүү | id Number биш | Давхардсан id |");
    out("| --- | --- | --- | --- | --- | --- |");

    const details = [];

    for (const { file, collection } of RESOURCES) {
        const json = readJson(file);
        const col = db.collection(collection);
        const count = await col.countDocuments();

        const notNumber = await col.countDocuments({ id: { $not: { $type: "number" } } });
        const dupIds = await col.aggregate([
            { $group: { _id: "$id", count: { $sum: 1 } } },
            { $match: { count: { $gt: 1 } } }
        ]).toArray();

        // JSON-д байгаа ч MongoDB-д олдохгүй id-ууд
        const dbIds = new Set((await col.find({}, { projection: { id: 1 } }).toArray()).map((d) => Number(d.id)));
        const missing = json.filter((r) => !dbIds.has(r.id)).map((r) => r.id);
        const jsonIds = new Set(json.map((r) => r.id));
        const extra = [...dbIds].filter((id) => !jsonIds.has(id));

        const diff = count - json.length;
        out(`| ${collection} | ${json.length} | ${count} | ${diff > 0 ? "+" : ""}${diff} | ${notNumber} | ${dupIds.length} |`);

        if (missing.length) details.push(`- **${collection}**: JSON-д байгаа ч MongoDB-д алга id: ${missing.join(", ")}`);
        if (extra.length) details.push(`- **${collection}**: MongoDB-д нэмэлт орсон id (import/CSV): ${extra.join(", ")}`);
        if (dupIds.length) details.push(`- **${collection}**: давхардсан id: ${dupIds.map((d) => d._id).join(", ")}`);

        if (collection === "students") {
            for (const field of ["code", "email"]) {
                const dups = await col.aggregate([
                    { $group: { _id: `$${field}`, count: { $sum: 1 } } },
                    { $match: { count: { $gt: 1 } } }
                ]).toArray();
                if (dups.length) details.push(`- **students**: давхардсан ${field}: ${dups.map((d) => d._id).join(", ")}`);
            }
        }
    }

    out();
    out("## Тайлбар");
    out(details.length ? details.join("\n") : "Зөрүү, давхардал илрээгүй.");

    const dir = path.join(__dirname, "..", "reports");
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, `migration-report${dbName ? "-" + dbName : ""}.md`);
    fs.writeFileSync(file, lines.join("\n") + "\n", "utf8");
    console.log(`\nХадгаллаа: ${file}`);

    await mongoose.disconnect();
})().catch(async (err) => {
    console.error("Алдаа:", err.message);
    await mongoose.disconnect();
    process.exit(1);
});
