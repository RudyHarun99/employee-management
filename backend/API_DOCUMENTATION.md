# API Documentation - Employee Management System

Base URL: `http://localhost:3000`

## Daftar Isi

- [Authentication](#authentication)
- [Admin Endpoints](#admin-endpoints)
- [Employee Endpoints](#employee-endpoints)
- [Leave Endpoints](#leave-endpoints)
- [Error Responses](#error-responses)

---

## Authentication

API ini menggunakan JWT (JSON Web Token) untuk autentikasi. Token disimpan dalam HTTP-only cookies:
- `access_token`: Berlaku selama 15 menit
- `refresh_token`: Berlaku selama 7 hari

### Protected Endpoints

Endpoint yang memerlukan autentikasi akan mengirimkan cookie `access_token` secara otomatis. Jika token expired, gunakan endpoint `/admin/refresh` untuk mendapatkan token baru.

---

## Admin Endpoints

### 1. Register Admin

Mendaftarkan admin baru ke sistem.

**Endpoint:** `POST /admin/register`

**Authentication:** Tidak diperlukan

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "birthDate": "1990-01-15",
  "gender": "Male",
  "password": "password123"
}
```

**Field Validations:**
- `firstName`: String, 1-20 karakter
- `lastName`: String, 1-20 karakter
- `email`: Format email valid
- `birthDate`: Format date (YYYY-MM-DD)
- `gender`: Enum ("Male" atau "Female")
- `password`: String, minimal 6 karakter

**Success Response (201):**
```json
{
  "status": 201,
  "message": "Admin registered successfully",
  "data": {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "birthDate": "1990-01-15T00:00:00.000Z",
    "gender": "Male",
    "createdAt": "2024-01-20T10:30:00.000Z",
    "updatedAt": "2024-01-20T10:30:00.000Z"
  }
}
```

---

### 2. Login Admin

Login untuk mendapatkan access token dan refresh token.

**Endpoint:** `POST /admin/login`

**Authentication:** Tidak diperlukan

**Request Body:**
```json
{
  "email": "john.doe@example.com",
  "password": "password123"
}
```

**Field Validations:**
- `email`: Format email valid
- `password`: String, minimal 6 karakter

**Success Response (200):**
```json
{
  "status": 200,
  "message": "Login successful",
  "data": {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "birthDate": "1990-01-15T00:00:00.000Z",
    "gender": "Male",
    "createdAt": "2024-01-20T10:30:00.000Z",
    "updatedAt": "2024-01-20T10:30:00.000Z"
  }
}
```

**Cookies Set:**
- `access_token`: JWT token (15 menit)
- `refresh_token`: JWT token (7 hari)

---

### 3. Refresh Token

Mendapatkan access token baru menggunakan refresh token.

**Endpoint:** `POST /admin/refresh`

**Authentication:** Memerlukan `refresh_token` cookie

**Request Body:** Tidak ada

**Success Response (200):**
```json
{
  "status": 200,
  "message": "Access token refreshed"
}
```

**Cookies Updated:**
- `access_token`: JWT token baru (15 menit)

---

### 4. Logout Admin

Menghapus token dan logout dari sistem.

**Endpoint:** `POST /admin/logout`

**Authentication:** Tidak diperlukan

**Request Body:** Tidak ada

**Success Response (200):**
```json
{
  "status": 200,
  "message": "Logged out successfully"
}
```

**Cookies Cleared:**
- `access_token`
- `refresh_token`

---

### 5. Get All Admins

Mendapatkan daftar semua admin.

**Endpoint:** `GET /admin`

**Authentication:** Tidak diperlukan

**Success Response (200):**
```json
{
  "status": 200,
  "message": "Admins fetched successfully",
  "data": [
    {
      "id": 1,
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@example.com",
      "birthDate": "1990-01-15T00:00:00.000Z",
      "gender": "Male",
      "createdAt": "2024-01-20T10:30:00.000Z",
      "updatedAt": "2024-01-20T10:30:00.000Z"
    }
  ]
}
```

---

### 6. Get Admin by ID

Mendapatkan detail admin berdasarkan ID.

**Endpoint:** `GET /admin/:id`

**Authentication:** Tidak diperlukan

**URL Parameters:**
- `id`: Integer (Admin ID)

**Success Response (200):**
```json
{
  "status": 200,
  "message": "Admin fetched successfully",
  "data": {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "birthDate": "1990-01-15T00:00:00.000Z",
    "gender": "Male",
    "createdAt": "2024-01-20T10:30:00.000Z",
    "updatedAt": "2024-01-20T10:30:00.000Z"
  }
}
```

---

### 7. Update Admin

Update data admin. Admin hanya bisa update data diri sendiri.

**Endpoint:** `PATCH /admin/:id`

**Authentication:** Diperlukan (JWT)

**URL Parameters:**
- `id`: Integer (Admin ID)

**Request Body:** (Semua field opsional)
```json
{
  "firstName": "Jane",
  "lastName": "Smith",
  "email": "jane.smith@example.com",
  "birthDate": "1992-05-20",
  "gender": "Female",
  "password": "newpassword123"
}
```

**Field Validations:**
- `firstName`: String, 1-20 karakter (opsional)
- `lastName`: String, 1-20 karakter (opsional)
- `email`: Format email valid (opsional)
- `birthDate`: Format date (opsional)
- `gender`: Enum ("Male" atau "Female") (opsional)
- `password`: String, minimal 6 karakter (opsional)

**Success Response (200):**
```json
{
  "status": 200,
  "message": "Admin updated successfully",
  "data": {
    "id": 1,
    "firstName": "Jane",
    "lastName": "Smith",
    "email": "jane.smith@example.com",
    "birthDate": "1992-05-20T00:00:00.000Z",
    "gender": "Female",
    "createdAt": "2024-01-20T10:30:00.000Z",
    "updatedAt": "2024-01-20T15:45:00.000Z"
  }
}
```

**Error Response (400):**
```json
{
  "statusCode": 400,
  "message": "You can only update your own profile"
}
```

---

### 8. Delete Admin

Menghapus admin dari sistem. Admin tidak bisa menghapus diri sendiri.

**Endpoint:** `DELETE /admin/:id`

**Authentication:** Diperlukan (JWT)

**URL Parameters:**
- `id`: Integer (Admin ID)

**Success Response (200):**
```json
{
  "status": 200,
  "message": "Admin deleted successfully",
  "data": {
    "id": 2,
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com"
  }
}
```

**Error Response (400):**
```json
{
  "statusCode": 400,
  "message": "You cannot delete yourself"
}
```

---

## Employee Endpoints

Semua endpoint employee memerlukan autentikasi JWT.

### 1. Create Employee

Menambahkan karyawan baru.

**Endpoint:** `POST /employee`

**Authentication:** Diperlukan (JWT)

**Request Body:**
```json
{
  "firstName": "Alice",
  "lastName": "Johnson",
  "email": "alice.johnson@example.com",
  "phoneNumber": "+62812345678",
  "address": "Jl. Sudirman No. 123, Jakarta",
  "gender": "Female"
}
```

**Field Validations:**
- `firstName`: String, 1-20 karakter
- `lastName`: String, 1-20 karakter (opsional)
- `email`: Format email valid
- `phoneNumber`: String, 1-20 karakter
- `address`: String
- `gender`: Enum ("Male" atau "Female")

**Success Response (201):**
```json
{
  "status": 201,
  "message": "Employee created successfully",
  "data": {
    "id": 1,
    "firstName": "Alice",
    "lastName": "Johnson",
    "email": "alice.johnson@example.com",
    "phoneNumber": "+62812345678",
    "address": "Jl. Sudirman No. 123, Jakarta",
    "gender": "Female",
    "createdAt": "2024-01-20T10:30:00.000Z",
    "updatedAt": "2024-01-20T10:30:00.000Z"
  }
}
```

---

### 2. Get All Employees

Mendapatkan daftar semua karyawan.

**Endpoint:** `GET /employee`

**Authentication:** Diperlukan (JWT)

**Success Response (200):**
```json
{
  "status": 200,
  "message": "Employees fetched successfully",
  "data": [
    {
      "id": 1,
      "firstName": "Alice",
      "lastName": "Johnson",
      "email": "alice.johnson@example.com",
      "phoneNumber": "+62812345678",
      "address": "Jl. Sudirman No. 123, Jakarta",
      "gender": "Female",
      "createdAt": "2024-01-20T10:30:00.000Z",
      "updatedAt": "2024-01-20T10:30:00.000Z"
    }
  ]
}
```

---

### 3. Get Employee by ID

Mendapatkan detail karyawan berdasarkan ID.

**Endpoint:** `GET /employee/:id`

**Authentication:** Diperlukan (JWT)

**URL Parameters:**
- `id`: Integer (Employee ID)

**Success Response (200):**
```json
{
  "status": 200,
  "message": "Employee fetched successfully",
  "data": {
    "id": 1,
    "firstName": "Alice",
    "lastName": "Johnson",
    "email": "alice.johnson@example.com",
    "phoneNumber": "+62812345678",
    "address": "Jl. Sudirman No. 123, Jakarta",
    "gender": "Female",
    "createdAt": "2024-01-20T10:30:00.000Z",
    "updatedAt": "2024-01-20T10:30:00.000Z",
    "Leave": []
  }
}
```

---

### 4. Update Employee

Update data karyawan.

**Endpoint:** `PATCH /employee/:id`

**Authentication:** Diperlukan (JWT)

**URL Parameters:**
- `id`: Integer (Employee ID)

**Request Body:** (Semua field opsional)
```json
{
  "firstName": "Alice",
  "lastName": "Williams",
  "email": "alice.williams@example.com",
  "phoneNumber": "+62812345679",
  "address": "Jl. Thamrin No. 456, Jakarta",
  "gender": "Female"
}
```

**Success Response (200):**
```json
{
  "status": 200,
  "message": "Employee updated successfully",
  "data": {
    "id": 1,
    "firstName": "Alice",
    "lastName": "Williams",
    "email": "alice.williams@example.com",
    "phoneNumber": "+62812345679",
    "address": "Jl. Thamrin No. 456, Jakarta",
    "gender": "Female",
    "createdAt": "2024-01-20T10:30:00.000Z",
    "updatedAt": "2024-01-20T15:45:00.000Z"
  }
}
```

---

### 5. Delete Employee

Menghapus karyawan dari sistem.

**Endpoint:** `DELETE /employee/:id`

**Authentication:** Diperlukan (JWT)

**URL Parameters:**
- `id`: Integer (Employee ID)

**Success Response (200):**
```json
{
  "status": 200,
  "message": "Employee deleted successfully",
  "data": {
    "id": 1,
    "firstName": "Alice",
    "lastName": "Williams",
    "email": "alice.williams@example.com"
  }
}
```

---

## Leave Endpoints

Semua endpoint leave memerlukan autentikasi JWT.

### 1. Create Leave

Membuat pengajuan cuti baru.

**Endpoint:** `POST /leave`

**Authentication:** Diperlukan (JWT)

**Request Body:**
```json
{
  "reason": "Liburan keluarga",
  "startDate": "2024-02-01",
  "endDate": "2024-02-05",
  "employeeId": 1
}
```

**Field Validations:**
- `reason`: String
- `startDate`: Format date (YYYY-MM-DD)
- `endDate`: Format date (YYYY-MM-DD)
- `employeeId`: Integer

**Success Response (201):**
```json
{
  "status": 201,
  "message": "Leave created successfully",
  "data": {
    "id": 1,
    "reason": "Liburan keluarga",
    "startDate": "2024-02-01T00:00:00.000Z",
    "endDate": "2024-02-05T00:00:00.000Z",
    "employeeId": 1,
    "createdAt": "2024-01-20T10:30:00.000Z",
    "updatedAt": "2024-01-20T10:30:00.000Z"
  }
}
```

---

### 2. Get All Leaves

Mendapatkan daftar semua cuti.

**Endpoint:** `GET /leave`

**Authentication:** Diperlukan (JWT)

**Success Response (200):**
```json
{
  "status": 200,
  "message": "Leaves fetched successfully",
  "data": [
    {
      "id": 1,
      "reason": "Liburan keluarga",
      "startDate": "2024-02-01T00:00:00.000Z",
      "endDate": "2024-02-05T00:00:00.000Z",
      "employeeId": 1,
      "createdAt": "2024-01-20T10:30:00.000Z",
      "updatedAt": "2024-01-20T10:30:00.000Z",
      "employee": {
        "id": 1,
        "firstName": "Alice",
        "lastName": "Johnson",
        "email": "alice.johnson@example.com"
      }
    }
  ]
}
```

---

### 3. Get Leave by ID

Mendapatkan detail cuti berdasarkan ID.

**Endpoint:** `GET /leave/:id`

**Authentication:** Diperlukan (JWT)

**URL Parameters:**
- `id`: Integer (Leave ID)

**Success Response (200):**
```json
{
  "status": 200,
  "message": "Leave fetched successfully",
  "data": {
    "id": 1,
    "reason": "Liburan keluarga",
    "startDate": "2024-02-01T00:00:00.000Z",
    "endDate": "2024-02-05T00:00:00.000Z",
    "employeeId": 1,
    "createdAt": "2024-01-20T10:30:00.000Z",
    "updatedAt": "2024-01-20T10:30:00.000Z",
    "employee": {
      "id": 1,
      "firstName": "Alice",
      "lastName": "Johnson",
      "email": "alice.johnson@example.com",
      "phoneNumber": "+62812345678",
      "address": "Jl. Sudirman No. 123, Jakarta",
      "gender": "Female"
    }
  }
}
```

---

### 4. Update Leave

Update data cuti.

**Endpoint:** `PATCH /leave/:id`

**Authentication:** Diperlukan (JWT)

**URL Parameters:**
- `id`: Integer (Leave ID)

**Request Body:** (Semua field opsional)
```json
{
  "reason": "Keperluan keluarga mendesak",
  "startDate": "2024-02-02",
  "endDate": "2024-02-06",
  "employeeId": 1
}
```

**Success Response (200):**
```json
{
  "status": 200,
  "message": "Leave updated successfully",
  "data": {
    "id": 1,
    "reason": "Keperluan keluarga mendesak",
    "startDate": "2024-02-02T00:00:00.000Z",
    "endDate": "2024-02-06T00:00:00.000Z",
    "employeeId": 1,
    "createdAt": "2024-01-20T10:30:00.000Z",
    "updatedAt": "2024-01-20T15:45:00.000Z"
  }
}
```

---

### 5. Delete Leave

Menghapus data cuti.

**Endpoint:** `DELETE /leave/:id`

**Authentication:** Diperlukan (JWT)

**URL Parameters:**
- `id`: Integer (Leave ID)

**Success Response (200):**
```json
{
  "status": 200,
  "message": "Leave deleted successfully",
  "data": {
    "id": 1,
    "reason": "Keperluan keluarga mendesak",
    "startDate": "2024-02-02T00:00:00.000Z",
    "endDate": "2024-02-06T00:00:00.000Z"
  }
}
```

---

## Error Responses

### 400 Bad Request
Request tidak valid atau validasi gagal.

```json
{
  "statusCode": 400,
  "message": [
    "email must be an email",
    "password must be longer than or equal to 6 characters"
  ],
  "error": "Bad Request"
}
```

### 401 Unauthorized
Token tidak valid atau tidak ada.

```json
{
  "statusCode": 401,
  "message": "Unauthorized"
}
```

### 404 Not Found
Resource tidak ditemukan.

```json
{
  "statusCode": 404,
  "message": "Admin not found",
  "error": "Not Found"
}
```

### 409 Conflict
Data sudah ada (misalnya email duplikat).

```json
{
  "statusCode": 409,
  "message": "Email already exists",
  "error": "Conflict"
}
```

### 500 Internal Server Error
Error server internal.

```json
{
  "statusCode": 500,
  "message": "Internal server error"
}
```

---

## Testing dengan cURL

### Register Admin
```bash
curl -X POST http://localhost:3000/admin/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "birthDate": "1990-01-15",
    "gender": "Male",
    "password": "password123"
  }'
```

### Login Admin
```bash
curl -X POST http://localhost:3000/admin/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{
    "email": "john.doe@example.com",
    "password": "password123"
  }'
```

### Get All Employees (dengan auth)
```bash
curl -X GET http://localhost:3000/employee \
  -b cookies.txt
```

### Create Employee (dengan auth)
```bash
curl -X POST http://localhost:3000/employee \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{
    "firstName": "Alice",
    "lastName": "Johnson",
    "email": "alice.johnson@example.com",
    "phoneNumber": "+62812345678",
    "address": "Jl. Sudirman No. 123, Jakarta",
    "gender": "Female"
  }'
```

---

## Notes

1. Semua response menggunakan format JSON
2. Timestamp menggunakan format ISO 8601
3. Gender hanya menerima nilai "Male" atau "Female"
4. Token JWT disimpan dalam HTTP-only cookies untuk keamanan
5. CORS dikonfigurasi untuk frontend di `http://localhost:3001`
6. Validation pipe aktif secara global untuk semua endpoint
