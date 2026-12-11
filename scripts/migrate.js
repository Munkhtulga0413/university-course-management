// mongoimport-ийн оронд Node.js-ээр migration хийх хувилбар.
// Mongoose schema-аар шалгагдсан өгөгдөл л орно.
//
//   node scripts/migrate.js          → collection хоосон бол импортлоно
//   node scripts/migrate.js --fresh  → collection-уудыг цэвэрлээд дахин импортлоно
//
// Хуучин JSON файлуудыг устгахгүй, зөвхөн уншина.
const { RESOURCES, readJson, connect, mongoose } = require("./_common");

const fresh = process.argv.includes("--fresh");

(async () => {
    await connect();

    for (const { file, collection, model } of RESOURCES) {
        const rows = readJson(file);
        const existing = await model.countDocuments();

        if (existing > 0 && !fresh) {
            console.log(`- ${collection}: ${existing} document аль хэдийн байна, алгаслаа (--fresh ашиглаж дахин импортлоно)`);
            continue;
        }
        if (fresh) await model.deleteMany({});

        await model.syncIndexes(); // unique index-уудыг үүсгэнэ
        const inserted = await model.insertMany(rows, { ordered: false });
        console.log(`✓ ${collection}: ${file}-аас ${rows.length} → ${inserted.length} document`);
    }

    await mongoose.disconnect();
    console.log("\nДууслаа. Шалгах: node scripts/migration-report.js");
})().catch(async (err) => {
    console.error("Migration алдаа:", err.message);
    await mongoose.disconnect();
    process.exit(1);
});
