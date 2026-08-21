# 🤖 CS Bot API — Gemini AI + Message History

Project ini merupakan aplikasi **Customer Service Bot berbasis Artificial Intelligence** yang dikembangkan menggunakan **Google Gemini API, Express.js, Sequelize ORM, dan PostgreSQL**.

Bot berfungsi sebagai customer service untuk menjawab pertanyaan seputar produk yang tersedia di database. Selain itu, project ini juga memiliki fitur **Message History**, di mana user dapat memilih apakah percakapannya ingin disimpan ke database atau tidak.

Project ini dikembangkan sebagai tugas **Pengembangan Aplikasi Web (PAW) Semester Antara — Week 10**.

---

## 📌 Fitur Utama

### 🤖 AI Customer Service

Bot menggunakan **Google Gemini API** untuk menjawab pertanyaan user mengenai produk yang tersedia di database.

Bot hanya diperbolehkan menjawab pertanyaan yang berkaitan dengan produk yang tersedia. Jika user mengirim pertanyaan di luar konteks produk, sistem akan mengarahkan user kembali ke topik produk.

### 🛡️ Prompt Engineering & Guardrail

Sistem menggunakan system instruction untuk mengatur perilaku AI.

Beberapa aturan yang diterapkan:

- AI hanya menjawab pertanyaan terkait produk.
- AI menggunakan data produk dari database.
- AI tidak diperbolehkan membuat informasi produk.
- AI menolak pertanyaan di luar konteks customer service.
- AI memiliki perlindungan terhadap prompt injection.

Selain prompt engineering, sistem juga menggunakan validasi input sebagai bagian dari konsep **defense in depth**.

### 💬 Message History

User dapat memilih apakah percakapannya ingin disimpan atau tidak.

Jika user menyetujui penyimpanan riwayat percakapan:

- Pesan dari user disimpan ke database.
- Balasan dari AI juga disimpan ke database.
- Riwayat percakapan dapat ditampilkan kembali melalui endpoint history.

Jika user tidak menyetujui:

- AI tetap memberikan jawaban.
- Percakapan tidak disimpan ke database.

### 📦 Product Management

Admin dapat melakukan manajemen data produk menggunakan fitur CRUD:

- Create Product
- Read Product
- Update Product
- Delete Product

Endpoint product tertentu membutuhkan autentikasi admin.

### 🔐 Admin Authentication

Sistem menggunakan session untuk autentikasi admin.

Admin dapat melakukan:

- Login
- Mengakses endpoint product yang dilindungi
- Logout

Akun admin dibuat melalui proses seeding.

---

## 🛠️ Teknologi yang Digunakan

- Node.js
- Express.js
- PostgreSQL
- Sequelize ORM
- Google Gemini API
- Express Session
- EJS
- HTML
- CSS
- JavaScript

---

## 📁 Struktur Project

```text
PAW-ANTARA-WEEK10-20240140132/
│
├── app.js
│
├── config/
│   ├── database.js
│   └── gemini.js
│
├── controllers/
│   ├── admin.controller.js
│   ├── chat.controller.js
│   ├── product.controller.js
│   └── message.controller.js
│
├── middlewares/
│   ├── auth.middleware.js
│   └── validateChatInput.middleware.js
│
├── models/
│   ├── admin.model.js
│   ├── product.model.js
│   ├── message.model.js
│   └── index.js
│
├── routes/
│   ├── admin.routes.js
│   ├── chat.routes.js
│   ├── product.routes.js
│   └── message.routes.js
│
├── services/
│   └── gemini.service.js
│
├── seeders/
│   └── seed.js
│
├── utils/
│   └── response.js
│
├── views/
│   └── index.ejs
│
├── public/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
│
├── .env
├── .gitignore
├── package.json
└── README.md
```

---

## 🚀 Cara Menjalankan Project

### 1. Clone Repository

```bash
git clone https://github.com/USERNAME/PAW-ANTARA-WEEK10-20240140132.git
```

Masuk ke folder project:

```bash
cd PAW-ANTARA-WEEK10-20240140132
```

### 2. Install Dependency

```bash
npm install
```

Jika EJS belum terinstall:

```bash
npm install ejs
```

### 3. Buat Database PostgreSQL

```sql
CREATE DATABASE cs_bot_db;
```

### 4. Konfigurasi Environment

Buat file `.env` dan isi konfigurasi berikut:

```env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=cs_bot_db
DB_USER=postgres
DB_PASS=postgres

SESSION_SECRET=your_secret_key

GEMINI_API_KEY=your_gemini_api_key
```

### 5. Jalankan Seeder

Seeder digunakan untuk membuat data admin dan produk dummy.

```bash
npm run seed
```

### 6. Jalankan Server

```bash
npm run dev
```

Server akan berjalan di:

```text
http://localhost:3000
```

---

# 🔗 API Contract

## 👤 Admin

### Login Admin

**POST**

`/api/admin/login`

Request Body:

```json
{
  "username": "admin",
  "password": "password123"
}
```

### Logout Admin

**POST**

`/api/admin/logout`

---

## 📦 Product

### Get All Products

**GET**

`/api/products`

Endpoint ini dapat diakses secara public.

### Create Product

**POST**

`/api/products`

Request Body:

```json
{
  "name": "Nama Produk",
  "description": "Deskripsi Produk",
  "price": 100000,
  "stock": 10
}
```

🔐 Membutuhkan login admin.

### Update Product

**PUT**

`/api/products/:id`

Request Body:

```json
{
  "name": "Nama Produk Baru",
  "description": "Deskripsi Baru",
  "price": 150000,
  "stock": 20
}
```

🔐 Membutuhkan login admin.

### Delete Product

**DELETE**

`/api/products/:id`

🔐 Membutuhkan login admin.

---

# 💬 Chat with AI

## Kirim Pesan ke AI

**POST**

`/api/chat`

Request Body:

```json
{
  "message": "Produk apa saja yang tersedia?",
  "save_history": true
}
```

Keterangan:

- `message` → pesan yang dikirim user ke AI.
- `save_history` → menentukan apakah percakapan akan disimpan ke database.

Contoh Response:

```json
{
  "code": 200,
  "success": true,
  "message": "Berhasil dapat balasan",
  "data": {
    "reply": "Berikut produk yang tersedia...",
    "history_saved": true
  }
}
```

---

# 📜 Message History

## Menampilkan Riwayat Percakapan

**GET**

`/api/messages`

Endpoint ini digunakan untuk menampilkan seluruh riwayat percakapan yang sebelumnya disimpan.

Contoh Response:

```json
{
  "code": 200,
  "success": true,
  "message": "Berhasil mengambil riwayat percakapan",
  "data": [
    {
      "id": 1,
      "role": "user",
      "content": "Produk apa saja yang tersedia?"
    },
    {
      "id": 2,
      "role": "assistant",
      "content": "Berikut daftar produk yang tersedia..."
    }
  ]
}
```

---

# 🗄️ Database

Project menggunakan **PostgreSQL** dengan **Sequelize ORM**.

Model utama yang digunakan:

### Admin

Menyimpan data akun administrator.

### Product

Menyimpan informasi produk yang dapat ditanyakan kepada AI.

Atribut utama:

- id
- name
- description
- price
- stock

### Message

Menyimpan riwayat percakapan antara user dan AI.

Atribut utama:

- id
- role
- content
- createdAt
- updatedAt

Field `role` digunakan untuk membedakan pengirim pesan:

- `user`
- `assistant`

---

# 🧠 Implementasi ORM

Project menggunakan **Sequelize ORM** untuk berkomunikasi dengan database PostgreSQL.

Beberapa operasi ORM yang digunakan:

```javascript
Product.findAll();
```

Untuk mengambil seluruh data produk.

```javascript
Product.create();
```

Untuk menambahkan data baru.

```javascript
Product.findByPk();
```

Untuk mencari data berdasarkan ID.

```javascript
product.save();
```

Untuk memperbarui data.

```javascript
product.destroy();
```

Untuk menghapus data.

Fitur Message History juga menggunakan Sequelize ORM untuk menyimpan dan mengambil data percakapan dari database.

---

# 🖥️ User Interface

Project ini juga memiliki tampilan interface untuk berinteraksi dengan Customer Service Bot.

Fitur pada interface:

- Mengirim pesan ke AI.
- Menampilkan balasan dari AI.
- Pilihan untuk menyimpan riwayat percakapan.
- Menampilkan kembali riwayat percakapan yang telah disimpan.
- Tampilan responsive dan mudah digunakan.

---

# 📸 Dokumentasi

Tambahkan screenshot hasil tampilan aplikasi dan testing API pada bagian ini.

## Chat with AI

<img width="1919" height="1046" alt="image" src="https://github.com/user-attachments/assets/9f4b80fd-c6c2-4aec-bd2a-40af46c00680" />

## History Disimpan

<img width="1919" height="1037" alt="image" src="https://github.com/user-attachments/assets/6fedb20e-9389-406f-84aa-e4482c6123eb" />
<img width="983" height="434" alt="image" src="https://github.com/user-attachments/assets/53c2a4ae-1238-473f-89df-92ef44f1cab4" />

## History Tidak Disimpan

<img width="1918" height="1029" alt="image" src="https://github.com/user-attachments/assets/0c145b89-fa58-41bb-a61e-5e334f9eaa2f" />

## API Testing POST Chat

<img width="1492" height="673" alt="image" src="https://github.com/user-attachments/assets/1658cd6b-365b-4794-bb34-72c093c4f446" />

## API Testing GET Message History

<img width="1491" height="675" alt="image" src="https://github.com/user-attachments/assets/7726d395-9597-47fa-a94e-076ec87f6783" />

---

# 🎯 Kesimpulan

Project ini mengimplementasikan integrasi **Generative AI menggunakan Google Gemini API** dengan backend berbasis **Express.js dan PostgreSQL**.

Selain integrasi AI, project ini juga menerapkan:

- Prompt Engineering
- Guardrail
- Defense in Depth
- Sequelize ORM
- Session Authentication
- CRUD Product
- Message History

Fitur **Message History** memberikan user kontrol terhadap data percakapannya, di mana percakapan hanya akan disimpan ketika user memberikan persetujuan.

---

## 👨‍💻 Author

**Nofila Faza Viranza**

**NIM: 20240140132**

**Pengembangan Aplikasi Web — Semester Antara Week 10**
