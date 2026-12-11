// Нэмэлт 5: CSV/Compass import-ын дараа id нь string болсон бол Number болгох.
//   node scripts/fix-csv-ids.js            → students
//   node scripts/fix-csv-ids.js courses    → өөр collection
const { connect, mongoose } = require("./_common");

const collection = process.argv[2] || "students";

(async () => {
    await connect();
    const col = mongoose.connection.db.collection(collection);

    const before = await col.countDocuments({ id: { $type: "string" } });
    console.log(`${collection}: id нь string байгаа document — ${before}`);

    // Зөвхөн бүхэл тоо агуулсан string-ийг хөрвүүлнэ ("20" → 20)
    const result = await col.updateMany(
        { id: { $type: "string", $regex: /^\s*\d+\s*$/ } },
        [{ $set: { id: { $toInt: { $trim: { input: "$id" } } } } }]
    );
    console.log(`Хөрвүүлсэн: ${result.modifiedCount}`);

    const bad = await col.find({ id: { $not: { $type: "number" } } }, { projection: { id: 1, code: 1 } }).toArray();
    if (bad.length) {
        console.log("Гараар засах шаардлагатай (тоо биш id):", bad);
    } else {
        console.log("Бүх id Number төрөлтэй боллоо.");
    }

    await mongoose.disconnect();
})().catch(async (err) => {
    console.error("Алдаа:", err.message);
    await mongoose.disconnect();
    process.exit(1);
});
