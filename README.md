# University Course Management

Их сургуулийн хичээл, оюутан, багш, тэнхимийн мэдээллийг удирдах вэб систем.
М.SW322 Вэб систем ба технологи хичээлийн лабораторийн ажил (№1–9).

## Технологи

| Хэсэг | Технологи |
| --- | --- |
| Backend | Node.js, Express 5, JWT, bcryptjs |
| Өгөгдлийн сан | MongoDB 8 + Mongoose (Student), JSON файл (Course, Teacher, Department, Room) |
| Frontend | Next.js 16 (App Router), React 19 |
| API баримт | OpenAPI 3.0 + Swagger UI |
| DevOps | Git, GitHub, Docker, Docker Compose, Vercel, AWS EC2 |

## Архитектур

```mermaid
flowchart LR
    U[Хэрэглэгч<br/>Browser] -->|HTTPS| F[Next.js frontend<br/>Vercel / localhost:3001]
    F -->|REST + JWT<br/>NEXT_PUBLIC_API_URL| B[Express API<br/>EC2 / Docker / localhost:3000]
    B -->|Mongoose| M[(MongoDB<br/>students)]
    B -->|fs| J[(data/*.json<br/>courses, teachers ...)]
```

Хүсэлтийн урсгал: Browser → Next.js хуудас → `fetch(NEXT_PUBLIC_API_URL + "/students")` →
Express: CORS → JSON → logger → `authenticateToken` → `authorizeRoles` → validation → controller →
MongoDB → JSON хариу → Browser.

## Хавтасны бүтэц

```
UniversityAPI/
├── config/          db.js (MongoDB холболт), jwt.js
├── controllers/     course, student (Mongoose), auth ...
├── middlewares/     logger, auth, authorize, validate*, errorHandler
├── models/          Student, Course, Teacher, Department (Mongoose)
├── routes/          /api/* route-ууд
├── scripts/         migrate, migration-report, fix-csv-ids
├── swagger/         openapi.yaml
├── data/            JSON өгөгдөл (migration-ийн эх)
├── frontend/        Next.js
├── Dockerfile, compose.yaml
└── server.js
```

## Локал ажиллуулах

Шаардлага: Node.js 22 LTS, MongoDB 8 (localhost:27017).

```powershell
# 1. Backend
copy .env.example .env        # JWT_SECRET-ийг бөглөнө
npm install
npm run migrate               # data/*.json → MongoDB (анх нэг удаа)
npm start                     # http://localhost:3000, Swagger: /api-docs

# 2. Frontend (өөр терминалд)
cd frontend
copy .env.example .env.local
npm install
npm run dev                   # http://localhost:3001
```

Туршилтын бүртгэл: `admin / admin123`, `teacher / teacher123`, `student / student123`.

## Docker-оор ажиллуулах

```powershell
docker compose up -d --build
docker compose exec backend npm run migrate   # анх нэг удаа өгөгдөл оруулах
```

API: http://localhost:3000/api/health · Swagger: http://localhost:3000/api-docs

## Орчны хувьсагч

| Хувьсагч | Хаана | Тайлбар |
| --- | --- | --- |
| `PORT` | backend | Анхдагч 3000 |
| `MONGODB_URI` | backend | MongoDB холболт |
| `JWT_SECRET` | backend | Урт санамсаргүй нууц үг, GitHub-д оруулахгүй |
| `CORS_ORIGINS` | backend | Зөвшөөрөх frontend origin-ууд, таслалаар |
| `NEXT_PUBLIC_API_URL` | frontend | Browser-оос дуудах API хаяг (`.../api`) |
| `API_URL` | frontend | Server Component-оос дуудах API хаяг |

## API

Бүх endpoint `/api`-аар эхэлнэ: `auth`, `courses`, `students`, `teachers`, `departments`, `rooms`, `health`.
Дэлгэрэнгүйг Swagger UI-аас (`/api-docs`) харна.

## Зохиогч
Мөнхтулга — М.SW322 лабораторийн ажил
## Student API
- `GET /api/students?search=болор` — нэр, овог, кодоор хайх
- `GET /api/students?page=1&limit=5` — хуудаслах
- Давхардсан code эсвэл email → `409 Conflict`
- Хамгаалалт: JWT токен + эрх (admin, teacher, student)