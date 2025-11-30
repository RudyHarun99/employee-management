# Employee Management System

Aplikasi manajemen karyawan yang terdiri dari backend API (NestJS) dan frontend web (Next.js).

## Daftar Isi

- [Prasyarat](#prasyarat)
- [Struktur Proyek](#struktur-proyek)
- [Setup Backend](#setup-backend)
- [Setup Frontend](#setup-frontend)
- [Menjalankan Aplikasi](#menjalankan-aplikasi)
- [Fitur Aplikasi](#fitur-aplikasi)

## Prasyarat

Pastikan sistem Anda sudah terinstall:

- **Node.js** (versi 20 atau lebih baru)
- **npm** (biasanya sudah terinstall bersama Node.js)
- **MySQL** (versi 5.7 atau lebih baru)

## Struktur Proyek

```
.
├── backend/          # NestJS API Server
│   ├── src/         # Source code
│   ├── prisma/      # Database schema & migrations
│   └── test/        # Test files
├── frontend/         # Next.js Web Application
│   ├── app/         # Pages & routing
│   ├── components/  # React components
│   └── lib/         # Utilities
└── README.md        # File ini
```

---

## Setup Backend

### 1. Masuk ke Direktori Backend

```bash
cd backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Database

Pastikan MySQL sudah berjalan, kemudian buat database baru:

```sql
CREATE DATABASE employee;
```

### 4. Konfigurasi Environment Variables

Jika file `.env` belum ada, copy dari template:

```bash
cp .env.example .env
```

File `.env` berisi konfigurasi berikut:

```env
# Application Settings
PORT=3000
NODE_ENV=development

# Database Configuration
DB_USER=prisma
DB_PASSWORD=prisma123
DB_HOST=localhost
DB_PORT=3306
DB_NAME=employee

DATABASE_URL="mysql://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_NAME}"

# JWT Authentication
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# CORS Configuration
FRONTEND_URL=http://localhost:3001
```

**Sesuaikan konfigurasi berikut**:
- **Database credentials**: Sesuaikan `DB_USER`, `DB_PASSWORD`, `DB_HOST`, dan `DB_PORT` dengan setup MySQL Anda
- **JWT_SECRET**: Ganti dengan secret key yang aman untuk production
  - Generate key: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
- **FRONTEND_URL**: URL frontend Anda (untuk production, ganti dengan domain production)

### 5. Jalankan Migrasi Database

```bash
npx prisma migrate dev
```

Perintah ini akan:
- Membuat tabel-tabel yang diperlukan (Admin, Employee, Leave)
- Generate Prisma Client

### 6. (Opsional) Seed Database

Untuk mengisi database dengan data awal:

```bash
npm run seed
```

Seed data akan membuat:
- **1 Admin** dengan kredensial:
  - Email: `admin@example.com`
  - Password: `password123`
- **3 Employee** (Ani Nuraini, Budi Syahbudi, Cecep Surecep)

### 7. Jalankan Backend Server

**Mode Development** (dengan auto-reload):

```bash
npm run start:dev
```

**Mode Production**:

```bash
npm run build
npm run start:prod
```

Backend akan berjalan di **http://localhost:3000**

---

## Setup Frontend

### 1. Masuk ke Direktori Frontend

Buka terminal baru (biarkan backend tetap berjalan), kemudian:

```bash
cd frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Konfigurasi API Endpoint

Frontend sudah dikonfigurasi untuk terhubung ke backend di `http://localhost:3000`. Jika backend Anda berjalan di port lain, edit file `frontend/lib/axios.ts`:

```typescript
const axiosInstance = axios.create({
  baseURL: 'http://localhost:3000', // Sesuaikan jika perlu
  withCredentials: true,
});
```

### 4. Jalankan Frontend Server

**Mode Development**:

```bash
npm run dev
```

**Mode Production**:

```bash
npm run build
npm run start
```

Frontend akan berjalan di **http://localhost:3001**

---

## Menjalankan Aplikasi

### Langkah Cepat

1. **Terminal 1 - Backend**:
   ```bash
   cd backend
   npm install
   npx prisma migrate dev
   npm run start:dev
   ```

2. **Terminal 2 - Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. **Buka Browser**:
   - Frontend: http://localhost:3001
   - Backend API: http://localhost:3000

4. **Login dengan Admin Default** (jika sudah menjalankan seed):
   - Email: `admin@example.com`
   - Password: `password123`

---

## Fitur Aplikasi

### Modul Admin
- Register admin baru
- Login admin
- Update profil admin
- Hapus admin

### Modul Employee
- Tambah karyawan baru
- Lihat daftar karyawan
- Update data karyawan
- Hapus karyawan
- Lihat detail karyawan

### Modul Leave (Cuti)
- Ajukan cuti karyawan
- Lihat daftar cuti
- Update data cuti
- Hapus data cuti
- Filter cuti berdasarkan karyawan

### Teknologi yang Digunakan

**Backend**:
- NestJS - Framework Node.js
- Prisma - ORM untuk database
- MySQL - Database
- JWT - Authentication
- Zod - Validation
- Bcrypt - Password hashing

**Frontend**:
- Next.js 16 - React framework
- React 19 - UI library
- Tailwind CSS - Styling
- Axios - HTTP client
- React Hook Form - Form management


---

## Troubleshooting

### Backend tidak bisa connect ke database

- Pastikan MySQL sudah berjalan
- Cek kredensial di file `.env`
- Pastikan database `employee` sudah dibuat

### JWT Authentication Error

Jika mendapat error terkait JWT authentication:
- Pastikan `JWT_SECRET` sudah diset di file `backend/.env`
- Untuk production, gunakan secret key yang kuat dan random
- Contoh generate secret key: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

### Port sudah digunakan

Jika port 3000 atau 3001 sudah digunakan:

**Backend**: Edit `backend/src/main.ts` dan ubah port
**Frontend**: Jalankan dengan `npm run dev -- -p 3002` (ganti 3002 dengan port yang tersedia)

### Prisma Client error

Jika ada error terkait Prisma Client, regenerate dengan:

```bash
cd backend
npx prisma generate
```

---

## Deployment

### Persiapan Production

#### Backend

1. **Setup Environment Variables untuk Production**:
   ```bash
   # Generate JWT Secret yang kuat
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

2. **Update `.env` untuk production**:
   ```env
   PORT=3000
   NODE_ENV=production
   
   # Database Production (gunakan credentials yang aman)
   DB_USER=prod_user
   DB_PASSWORD=strong_secure_password_here
   DB_HOST=your-db-host.com
   DB_PORT=3306
   DB_NAME=employee_prod
   
   DATABASE_URL="mysql://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_NAME}?ssl=true"
   
   # JWT Secret (gunakan hasil generate di atas)
   JWT_SECRET=your_generated_secret_key_here
   
   # Frontend Production URL
   FRONTEND_URL=https://your-frontend-domain.com
   ```

3. **Build dan Deploy**:
   ```bash
   npm run build
   npm run start:prod
   ```

4. **Jalankan Migrasi di Production**:
   ```bash
   npx prisma migrate deploy
   ```

#### Frontend

1. **Update API endpoint** di `frontend/lib/axios.ts`:
   ```typescript
   const axiosInstance = axios.create({
     baseURL: process.env.NEXT_PUBLIC_API_URL || 'https://your-backend-domain.com',
     withCredentials: true,
   });
   ```

2. **Build dan Deploy**:
   ```bash
   npm run build
   npm run start
   ```

### Security Checklist untuk Production

- ✅ JWT_SECRET menggunakan string random yang kuat (minimal 32 karakter)
- ✅ Database password yang kuat dan unik
- ✅ SSL/TLS enabled untuk koneksi database
- ✅ CORS dikonfigurasi hanya untuk domain frontend yang valid
- ✅ File `.env` tidak di-commit ke version control (sudah ada di `.gitignore`)
- ✅ NODE_ENV diset ke `production`
- ✅ Rate limiting diaktifkan (opsional, bisa ditambahkan)
- ✅ Helmet.js untuk security headers (opsional, bisa ditambahkan)

---

## Lisensi

UNLICENSED - Private project
