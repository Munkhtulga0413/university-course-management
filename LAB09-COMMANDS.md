# Лаборатори №9 — гүйцэтгэх алхмууд (Windows PowerShell)

Repository-ийн үндэс нь `D:\UniversityAPI` (backend), frontend нь `frontend\` хавтас.
Бүх командыг `D:\UniversityAPI`-аас ажиллуулна (өөрөөр заагаагүй бол).

---

## I. Git

### 0. Commit хийхээс өмнө цэвэрлэх

Эдгээр нь одоо ашиглагдахгүй байгаа хуучин файлууд, repository-д оруулах шаардлагагүй:

- `middleware\` хавтас (одоо `middlewares\` ашиглаж байна)
- үндсэн хавтсан дахь `courses.json` (жинхэнэ нь `data\courses.json`)

```powershell
git --version
git config --global user.name "Таны нэр"
git config --global user.email "таны@имэйл.com"
git config --list
```

### 1. Repository үүсгэж эхний commit

```powershell
cd D:\UniversityAPI
git init
git status                      # .env, node_modules, .next харагдахгүй байх ёстой
git add .
git status                      # ногооноор: юу commit болох вэ
git commit -m "Initial university course management project"
git log --oneline
```

> `git status` дээр `.env` эсвэл `frontend/.env.local` харагдвал ЗОГС — `.gitignore` ажиллахгүй байна.

### 2. Хоёр дахь commit (README өөрчлөх)

README.md-д жижиг өөрчлөлт хийнэ (жишээ нь нэрээ нэмнэ), дараа нь:

```powershell
git status
git diff                        # юу өөрчлөгдсөнийг улаан/ногооноор харуулна
git add README.md
git commit -m "Update project documentation"
git log --oneline
```

`git restore README.md` — commit хийгээгүй өөрчлөлтийг буцаана (өөрчлөлт устна, болгоомжтой).

---

## II. GitHub

### 1. Repository үүсгэж push хийх

GitHub → **New repository** → нэр: `university-course-management` → **README нэмэхгүй** → Create.

```powershell
git remote add origin https://github.com/USERNAME/university-course-management.git
git branch -M main
git push -u origin main
```

Нууц үг асуувал: GitHub → Settings → Developer settings → **Personal access token** үүсгэж нууц үгийн оронд оруулна
(эсвэл Git Credential Manager-ийн browser цонхоор нэвтэрнэ).

### 2. Branch → Pull Request

```powershell
git switch -c feature/student-api
```

Жижиг өөрчлөлт хийнэ — жишээ нь README.md-ийн төгсгөлд:

```markdown
## Student API
- GET /api/students?search=болор&page=1&limit=5
- Давхардсан code/email → 409 Conflict
```

```powershell
git add .
git commit -m "Document student API search and pagination"
git push -u origin feature/student-api
```

GitHub → **Pull requests → New pull request** → base: `main`, compare: `feature/student-api` →
тайлбар бичнэ → **Create pull request** → **Merge pull request**.

```powershell
git switch main
git pull origin main
```

### 3. Merge conflict (зориуд үүсгэж шийдэх)

```powershell
git switch -c feature/config
# README.md-ийн "Анхдагч 3000" мөрийг "Анхдагч 7000" болгоно
git commit -am "Change default port in docs"
git switch main
# Яг ижил мөрийг "Анхдагч 5000" болгоно
git commit -am "Change default port to 5000 in docs"
git merge feature/config          # → CONFLICT
```

README.md-д `<<<<<<<`, `=======`, `>>>>>>>` тэмдэгтүүд гарна. Зөв утгыг үлдээж тэмдэгтүүдийг устгаад:

```powershell
git add README.md
git commit -m "Resolve merge conflict"
git push
```

### 4. Issue

GitHub → **Issues → New issue**, жишээ нь:

- **Гарчиг:** Course, Teacher, Department controller-уудыг MongoDB руу шилжүүлэх
- **Тайлбар:** Model-ууд `models/`-д бэлэн. Controller-ууд одоогоор `data/*.json` уншдаг.

---

## III. Docker

Docker Desktop асаалттай байх ёстой. Локал `node server.js` ажиллаж байвал зогсооно (3000 порт давхцана).

```powershell
docker --version
docker info
docker images
docker ps
```

### 1. Ганц image, container

```powershell
docker build -t university-api .
docker images
docker run -d --name university-api -p 3000:3000 `
  -e MONGODB_URI=mongodb://host.docker.internal:27017/university_course_management `
  -e JWT_SECRET=local-test-secret `
  university-api
docker ps
docker logs university-api
```

Шалгах: http://localhost:3000/api/health → `"database":"connected"`.
`host.docker.internal` = container дотроос таны компьютерийн локал MongoDB руу хандах хаяг
(container дотор `localhost` гэдэг нь container өөрөө).

```powershell
docker stop university-api
docker start university-api
docker rm -f university-api
```

### 2. Docker Compose (backend + MongoDB)

```powershell
docker compose up -d --build
docker compose ps                    # mongodb: healthy, backend: running
docker compose logs backend          # "MongoDB connected successfully"
docker compose logs mongodb
docker compose exec backend npm run migrate   # data/*.json → container-ийн MongoDB
```

Шалгах: http://localhost:3000/api/health, http://localhost:3000/api-docs, frontend http://localhost:3001.

Compass-аар container-ийн MongoDB-г харах: `mongodb://127.0.0.1:27018`.

### 3. Өгөгдөл хадгалагдаж байгааг шалгах

```powershell
# Swagger-ээр нэг оюутан нэмнэ, дараа нь:
docker compose down                  # volume хадгалагдана
docker compose up -d
# GET /api/students → нэмсэн оюутан байсаар байна
```

> `docker compose down -v` ашиглахгүй — `mongo_data` volume устаж өгөгдөл алдагдана.

---

## IV. Vercel ба AWS

### 1. Vercel (frontend)

1. https://vercel.com → **Add New → Project** → GitHub-аа холбож `university-course-management` сонгоно.
2. **Root Directory:** `frontend`
3. **Framework Preset:** Next.js (автоматаар танина).
4. **Environment Variables:**
   - `NEXT_PUBLIC_API_URL` = `https://ТАНЫ-BACKEND/api`
   - `API_URL` = `https://ТАНЫ-BACKEND/api`
5. **Deploy** → үүссэн `https://...vercel.app` хаягийг нээнэ.

> Vercel хуудас HTTPS тул backend ч **HTTPS** байх ёстой — `http://` эсвэл `localhost` API-г browser хаана
> (mixed content). Backend-ээ доорх EC2 алхмаар байршуулаагүй бол нүүр хуудас нээгдэх ч login ажиллахгүй.

Backend-ийн CORS-д Vercel domain-оо нэмнэ (EC2 дээрх `.env`):

```
CORS_ORIGINS=https://university-course-management.vercel.app,http://localhost:3001
```

Шалгах: F12 → Network → хүсэлт `https://ТАНЫ-BACKEND/api/...` руу явж байгаа эсэх, Console-д CORS алдаа байхгүй эсэх.

### 2. AWS EC2 (backend)

1. EC2 → **Launch instance** → Ubuntu Server 24.04 → `t2.micro`/`t3.micro` (free tier).
2. Key pair → `university-key.pem` татаж аюулгүй хадгална (GitHub-д хэзээ ч оруулахгүй).
3. Security Group: **SSH 22 — My IP**, **HTTP 80**, **HTTPS 443 — Anywhere**. 3000, 27017-г нээхгүй.
4. Launch → **Public IPv4** хаягийг тэмдэглэнэ.

```powershell
# .pem-ийн эрхийг зөвхөн өөртөө (Windows)
icacls .\university-key.pem /inheritance:r
icacls .\university-key.pem /grant:r "$($env:USERNAME):(R)"
ssh -i .\university-key.pem ubuntu@PUBLIC_IP
```

Сервер дээр (Docker Compose-оор — MongoDB хамт):

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y git docker.io docker-compose-v2 nginx
sudo usermod -aG docker ubuntu && newgrp docker

git clone https://github.com/USERNAME/university-course-management.git
cd university-course-management
nano .env
```

```
JWT_SECRET=<openssl rand -hex 32 гэж үүсгэсэн урт утга>
CORS_ORIGINS=https://university-course-management.vercel.app
```

```bash
docker compose up -d --build
docker compose exec backend npm run migrate
curl http://localhost:3000/api/health
```

Nginx reverse proxy (`/etc/nginx/sites-available/default`-ийн `location /` хэсэг):

```nginx
location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

```bash
sudo nginx -t && sudo systemctl reload nginx
# HTTPS: domain байхгүй бол PUBLIC_IP-г цэгтэй нь sslip.io-д ашиглаж болно (ж: 3.15.20.7.sslip.io)
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d 3-15-20-7.sslip.io
```

Docker-гүй хувилбар (лабын жишээ): `npm ci` → `.env` → `pm2 start server.js --name university-api` → `pm2 save`.
Энэ үед MongoDB-г тусад нь (Atlas эсвэл серверт) бэлдэнэ.

> **Лабын дараа:** EC2 instance-ийг **Stop/Terminate** хийж, Billing dashboard-ийг шалгана.

---

## Дүгнэлт асуултын хариулт (тайланд)

**6. Git ба GitHub.** Git нь компьютер дээр ажилладаг хувилбарын удирдлагын хэрэгсэл: өөрчлөлтийг commit болгон
хадгалж, түүхийг харах, буцаах, branch үүсгэх боломж олгоно. GitHub нь Git repository-г үүлэнд байршуулж,
Pull Request, Issue, код хянах зэрэг хамтын ажиллагааны үйлчилгээ нэмдэг платформ.

**7. Branch ба Pull Request.** Branch нь `main` дахь тогтвортой кодыг эвдэлгүйгээр шинэ боломжийг тусад нь
хөгжүүлэх боломж олгоно. Pull Request нь өөрчлөлтийг `main`-д нэгтгэхээс өмнө бусад хүнээр хянуулж, хэлэлцэх,
алдааг эрт илрүүлэх цэг болдог.

**8. Image ба Container.** Image нь апп ажиллахад хэрэгтэй бүх зүйлийг (Node.js, код, сан) агуулсан өөрчлөгддөггүй
загвар. Container нь тухайн image-ээс үүсгэсэн, ажиллаж буй тусгаарлагдсан процесс. Нэг image-ээс олон container үүсгэж болно.

**9. Docker Compose.** Олон container-ийг (backend, MongoDB) нэг YAML файлаар тодорхойлж, нэг командаар асаана.
Тэдгээрийн сүлжээ (`mongodb` hostname), volume, орчны хувьсагч, эхлэх дарааллыг (`depends_on` + healthcheck) зохицуулна.

**10. Vercel ба AWS.** Vercel нь Next.js frontend-д зориулагдсан: GitHub push бүрт автоматаар build, deploy хийж,
HTTPS, CDN-ийг өөрөө тохируулна. AWS EC2 нь бүрэн удирддаг виртуал сервер тул удаан ажиллах Express сервер,
MongoDB, Nginx зэргийг өөрийн хүссэнээр тохируулахад тохиромжтой, гэхдээ тохиргоо, аюулгүй байдлыг өөрөө хариуцна.

**11. API URL-ийг environment variable-аар.** Локал (`http://localhost:3000/api`), Docker, production
(`https://.../api`) орчинд API өөр хаягтай. Хувьсагчаар өгснөөр кодыг өөрчлөхгүйгээр орчин бүрт ижил кодыг ашиглана.

**12. HTTPS, CORS, database security, backup.** HTTPS нь нууц үг, JWT токеныг замд нь хулгайлагдахаас хамгаална.
CORS нь зөвхөн өөрийн frontend-ийн browser хүсэлтийг зөвшөөрнө. MongoDB-г нууц үг болон сүлжээний хязгаарлалтгүй
нээвэл хэн ч өгөгдлийг уншиж, устгаж чадна. Backup нь алдаа, халдлага, буруу командын дараа өгөгдлийг сэргээх цорын ганц арга.
