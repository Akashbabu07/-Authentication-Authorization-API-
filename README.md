# 🔐 Authentication & Authorization API (Node.js + MongoDB)

A backend-only authentication system built using **Node.js, Express, MongoDB, JWT, and Cookies**.  
Supports **User Registration, Login, Logout, Profile Access, and Admin-only routes**.

---

## 🚀 Features

- User registration with hashed passwords
- Login with JWT stored in **HTTP-only cookies**
- Secure logout
- Protected user profile route
- Role-based authorization (USER / ADMIN)
- MongoDB connection using Mongoose
- Clean MVC folder structure

---

## 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Token)
- bcryptjs
- Cookie-parser
- dotenv
- CORS

---

## 📂 Project Structure

src/
│── config/
│ └── db.js
│
│── controllers/
│ └── authController.js
│
│── middleware/
│ └── authMiddleware.js
│
│── models/
│ └── User.js
│
│── routes/
│ └── authRoutes.js
│
│── utils/
│ └── generateToken.js
│
│── app.js
│── server.js
│── .env



---

## 🔐 Authentication Flow

1. User registers → password is hashed using bcrypt
2. JWT is generated and stored in HTTP-only cookie
3. Protected routes verify JWT from cookies
4. Role-based access checks for admin routes

---

## 🔗 API Endpoints

### 🧑‍💻 Auth Routes

| Method | Endpoint | Description |
|------|--------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/logout` | Logout user |
| GET | `/api/auth/profile` | Get logged-in user profile |
| GET | `/api/auth/admin` | Admin-only route |

---

## 🧪 Sample Request Body

### Register
```json
{
  "name": " ",
  "email": "xys@gmail.com",
  "password": "password123"
}


Login
{
  "email": "axsy@gmail.com",
  "password": "password123"
}

PORT=
MONGO_URI=
JWT_SECRET=
JWT_EXPIRE=

▶️ Run Project Locally
# Install dependencies
npm install

# Start server
npm run dev


Server will start at:

http://localhost:5000


🧱 User Roles

USER (default)

ADMIN (manually set in database)

Admin-only route is protected using middleware.

🔒 Security Practices Used

Password hashing with bcrypt

HTTP-only cookies (XSS safe)

JWT verification middleware

Role-based access control

Environment variables for secrets

📌 Possible Improvements

Refresh token implementation

Rate limiting

Email verification

Password reset flow

Token blacklisting

Logging & monitoring