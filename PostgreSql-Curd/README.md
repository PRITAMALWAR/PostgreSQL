# 🚀 PostgreSQL CRUD API (Node.js + Express)

A simple backend project demonstrating **CRUD operations** using **Node.js, Express, and PostgreSQL**.

---

## 📌 Features

* ✅ Create User
* ✅ Get All Users
* ✅ Get Single User
* ✅ Update User
* ✅ Delete User
* ✅ PostgreSQL Database Integration
* ✅ REST API Structure

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* PostgreSQL
* pg (node-postgres)
* dotenv
* CORS

---

## 📁 Project Structure

```
pg-crud-app/
│
├── controllers/
│   └── userController.js
├── routes/
│   └── userRoutes.js
├── db.js
├── index.js
├── .env
└── package.json
```

---

## ⚙️ Installation

### 1️⃣ Clone the repository

```bash
git clone <your-repo-url>
cd pg-crud-app
```

---

### 2️⃣ Install dependencies

```bash
npm install
```

---

### 3️⃣ Setup environment variables

Create `.env` file:

```
PORT=5000
DB_USER=postgres
DB_PASSWORD=1234
DB_HOST=localhost
DB_PORT=5433
DB_NAME=textDB
```

---

## 🗄️ Database Setup

Open PostgreSQL and run:

```sql
CREATE DATABASE "textDB";

\c "textDB";

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  age INT
);
```

---

## ▶️ Run the Server

```bash
node index.js
```

OR (for auto-restart):

```bash
npx nodemon index.js
```

---

## 🌐 API Endpoints

### 🔹 Create User

POST `/users`

```json
{
  "name": "Pritam",
  "email": "pritam@gmail.com",
  "age": 22
}
```

---

### 🔹 Get All Users

GET `/users`

---

### 🔹 Get Single User

GET `/users/:id`

---

### 🔹 Update User

PUT `/users/:id`

```json
{
  "name": "Updated Name",
  "email": "updated@gmail.com",
  "age": 25
}
```

---

### 🔹 Delete User

DELETE `/users/:id`

---

## 🧪 Testing

Use tools like:

* Postman
* Thunder Client (VS Code)

---

## ⚠️ Common Issues

* ❌ Database not running → Start PostgreSQL
* ❌ Wrong port → Use correct port (5433)
* ❌ Wrong password → Reset PostgreSQL password
* ❌ Table not found → Create table

---

## 📈 Future Improvements

* 🔐 Authentication (JWT)
* 🔒 Password hashing (bcrypt)
* 📊 Pagination & filtering
* 🧾 Validation (Joi/Zod)
* 🌍 Deployment (Render / Railway)

---

## 👨‍💻 Author

**Pritam Verma**
Backend Developer 🚀

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!
