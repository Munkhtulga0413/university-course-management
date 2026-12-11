# Лаборатори №8 — гүйцэтгэх командууд (Windows)

Бүх командыг **PowerShell** дээр `D:\UniversityAPI` хавтаснаас ажиллуулна.
Хуучин `data\*.json` файлуудыг migration баталгаажтал устгахгүй.

```powershell
cd D:\UniversityAPI
$URI = "mongodb://127.0.0.1:27017/university_course_management"
```

## I. Суулгалт ба холболт

1. MongoDB Community Server (MSI, Complete, *Install MongoD as a Service*, Compass) — https://www.mongodb.com/try/download/community
2. mongosh — https://www.mongodb.com/try/download/shell
3. Database Tools — https://www.mongodb.com/try/download/database-tools
   (`bin` хавтсыг PATH-д нэмнэ, ж: `C:\Program Files\MongoDB\Tools\100\bin`)

```powershell
mongosh --version
mongoimport --version
mongoexport --version
mongodump --version
mongorestore --version
mongosh "mongodb://127.0.0.1:27017" --eval "show dbs"
```

## I. Migration (JSON → MongoDB)

```powershell
mongosh $URI --eval 'db.createCollection("students"); show collections'

mongoimport --uri=$URI --collection=students    --file="data/students.json"    --jsonArray
mongoimport --uri=$URI --collection=courses     --file="data/courses.json"     --jsonArray
mongoimport --uri=$URI --collection=teachers    --file="data/teachers.json"    --jsonArray
mongoimport --uri=$URI --collection=departments --file="data/departments.json" --jsonArray
```

Шалгах — тоо, давхардал, id-ийн төрлийг харьцуулж `reports\migration-report.md` болгон хадгална:

```powershell
npm run report
```

Гараар шалгах бол:

```powershell
mongosh $URI --eval 'db.students.countDocuments(); db.students.find().limit(5)'
```

> Дахин импортлох бол давхардал үүснэ. Цэвэрлээд дахин хийх: `mongosh $URI --eval 'db.students.deleteMany({})'`
> Эсвэл `npm run migrate:fresh` — Node.js script-ээр 4 collection-ийг цэвэрлэж дахин импортлоно.

## II. JSON импорт / экспорт

```powershell
mongosh $URI --quiet --eval 'db.students.countDocuments()'      # өмнө
mongoimport --uri=$URI --collection=students --file="data/import_students.json" --jsonArray
mongosh $URI --quiet --eval 'db.students.countDocuments()'      # дараа (+2)

mongoexport --uri=$URI --collection=students --out="backup_students.json" --jsonArray --pretty
mongoexport --uri=$URI --collection=students --fields=id,code,firstName,lastName,email --out="students_public.json" --jsonArray --pretty
```

## II. CSV импорт / экспорт

```powershell
mongoimport --uri=$URI --collection=students --type=csv --headerline --file="data/students.csv"

# id талбарын төрөл (int байх ёстой)
mongosh $URI --eval 'db.students.aggregate([{ $project: { id: 1, idType: { $type: "$id" }, code: 1 } }, { $limit: 20 }])'

# string болсон бол засах (Нэмэлт 5)
npm run fix-ids

mongoexport --uri=$URI --collection=students --type=csv --fields=id,code,firstName,lastName,email --out="students_export.csv"
```

> Excel-д кирилл эвдэрвэл: Data → From Text/CSV → File Origin: **65001: Unicode (UTF-8)**.

Compass: `mongodb://127.0.0.1:27017` → university_course_management → students → **Add Data → Import File** / **Export Data**.

## III. Backup ба Restore

```powershell
mkdir C:\mongo-backups -Force

mongodump --uri="mongodb://127.0.0.1:27017" --out="C:/mongo-backups/full-backup"
mongodump --uri=$URI --out="C:/mongo-backups/university-backup"
mongodump --uri=$URI --collection=students --out="C:/mongo-backups/students-only"
mongodump --uri=$URI --archive="C:/mongo-backups/university.archive" --gzip

# test_restore руу сэргээх (эх database-д хүрэхгүй, --drop ашиглахгүй)
mongorestore --uri="mongodb://127.0.0.1:27017" --nsFrom="university_course_management.*" --nsTo="test_restore.*" "C:/mongo-backups/university-backup/university_course_management"

# Archive хувилбар, өөр нэртэй database руу (Нэмэлт 7)
mongorestore --uri="mongodb://127.0.0.1:27017" --archive="C:/mongo-backups/university.archive" --gzip --nsFrom="university_course_management.*" --nsTo="test_restore_archive.*"

# Тоо харьцуулах
npm run report -- test_restore
npm run report -- test_restore_archive
```

## IV. Express + Mongoose

```powershell
npm install
node server.js
```

`MongoDB connected successfully` гарсны дараа `http://localhost:3000/api-docs` дээр Students хэсгийг туршина.

| Туршилт | Хүсэлт | Хүлээгдэх |
| --- | --- | --- |
| Бүх оюутан | GET /api/students | 200 |
| Нэг оюутан | GET /api/students/2 | 200 |
| Буруу ID | GET /api/students/abc | 400 |
| Байхгүй ID | GET /api/students/9999 | 404 |
| Нэмэх | POST /api/students | 201 |
| Давхардсан email | POST /api/students (ижил email) | 409 |
| Засах | PUT /api/students/2 | 200 |
| Устгах | DELETE /api/students/2 (admin) | 200 |
| Token байхгүй | GET /api/students | 401 |
| Teacher устгах | DELETE /api/students/3 (teacher) | 403 |
| Хайлт | GET /api/students?search=болор | 200 |
| Pagination | GET /api/students?page=1&limit=5 | 200 + pagination |

POST body (id-г сервер үүсгэнэ):

```json
{ "code": "ST2026099", "firstName": "Номин", "lastName": "Бат", "email": "nomin99@example.com" }
```
