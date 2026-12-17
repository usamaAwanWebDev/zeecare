# zeecare
Full-stack MERN medical appointment system with Patient Website, Admin Dashboard, and REST API. JWT cookie auth, bcrypt passwords, role-based access (Admin/Patient/Doctor), doctor management, appointment workflow, and messaging. React (Vite) + Node.js + Express + MongoDB.
zee-care/
Folder Structure
│
├── backend/                          # Node.js + Express + MongoDB API
│   ├── config/
│   │   └── config.env.example        # Env template (NOT real secrets)
│   ├── controllers/                  # (or controller/) Business logic
│   │   ├── appointmentController.js
│   │   ├── messageController.js
│   │   └── userController.js
│   ├── database/
│   │   └── dbConnection.js
│   ├── middlewares/
│   │   ├── auth.js                   # JWT + role checks
│   │   ├── catchAsyncErrors.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── appointmentSchema.js
│   │   ├── messageSchema.js
│   │   └── userSchema.js
│   ├── routers/                      # (or router/)
│   │   ├── appointmentRouter.js
│   │   ├── messageRouter.js
│   │   └── userRouter.js
│   ├── utils/
│   │   ├── jwtToken.js
│   │   └── userHelpers.js
│   ├── uploads/                      # Local uploaded avatars
│   │   └── .gitkeep
│   ├── temp/                         # Temporary uploads
│   │   └── .gitkeep
│   ├── app.js                        # Express app setup
│   ├── server.js                     # Server entry point
│   ├── package.json
│   ├── package-lock.json
│   └── .gitignore
│
├── frontend/                         # Patient-facing React app
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── AppointmentForm.jsx
│   │   │   ├── Biography.jsx
│   │   │   ├── Departments.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── MessageForm.jsx
│   │   │   └── Navbar.jsx
│   │   ├── context/
│   │   │   └── Context.jsx
│   │   ├── pages/
│   │   │   ├── AboutUs.jsx
│   │   │   ├── Appointment.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── axios.js
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── dashboard/                        # Admin React app
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── context/
│   │   │   └── Context.jsx
│   │   ├── pages/
│   │   │   ├── AddNewAdmin.jsx
│   │   │   ├── AddNewDoctor.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Doctors.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Message.jsx
│   │   │   └── Sidebar.jsx
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── axios.js
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── .gitignore                        # Root gitignore
├── .gitattributes
├── LICENSE
└── README.md                         # Main project documentation
Project Details
# 🏥 Zee Care — Full-Stack Healthcare Appointment & Management System

A full-stack MERN application that provides two independent web apps:

- **Patient Website** — browse departments, book appointments, send messages.
- **Admin Dashboard** — manage doctors, appointments, messages, and admins.

Built with **Node.js, Express, MongoDB, React (Vite), JWT authentication, bcrypt, and role-based access control**.

---

## 📌 Key Highlights

- Secure **JWT authentication** using httpOnly cookies.
- **Role-based authorization** (`Admin`, `Patient`, `Doctor`).
- **Bcrypt password hashing** with Mongoose pre-save middleware.
- **Doctor onboarding** with avatar upload.
- **Appointment workflow** with status management:
  - `Pending` → `Accepted` / `Rejected`
- **Contact/message system** from public website to admin dashboard.
- **Protected routes** on both client and server.
- Clean **monorepo** structure: `backend/`, `frontend/`, `dashboard/`.

---

## 🏗️ System Architecture

```text
Patient Website (React, Vite) ─┐
                               ├──► Express API (Node.js) ──► MongoDB
Admin Dashboard (React, Vite) ─┘
```

- Backend API runs on **port 4000**.
- Patient frontend runs on **port 5173**.
- Admin dashboard runs on **port 5174**.
- Authentication cookies are shared via CORS credentials.

---

## 🧰 Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT (`jsonwebtoken`)
- `bcrypt` for password hashing
- `cookie-parser`
- `cors`
- `express-fileupload`
- `validator`
- `dotenv`

### Frontend (Patient)
- React (Vite)
- React Router DOM
- Axios
- React Toastify
- React Icons

### Dashboard (Admin)
- React (Vite)
- React Router DOM
- Axios
- React Toastify
- React Icons

---

## 🔐 Authentication Flow

1. User registers or logs in.
2. Backend validates credentials and signs a JWT.
3. JWT is stored in an **httpOnly cookie**:
   - `adminToken` for admins
   - `patientToken` for patients
4. Protected routes verify the cookie and check user role.
5. Logout clears the cookie.

---

## 📡 API Endpoints

### User Routes
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/v1/user/patient/register` | Public | Register patient |
| POST | `/api/v1/user/login` | Public | Login (Admin / Patient / Doctor) |
| POST | `/api/v1/user/admin/addnew` | Admin | Add new admin |
| POST | `/api/v1/user/doctor/addnew` | Admin | Add new doctor |
| GET | `/api/v1/user/doctors` | Public | List all doctors |
| GET | `/api/v1/user/admin/me` | Admin | Current admin |
| GET | `/api/v1/user/patient/me` | Patient | Current patient |
| GET | `/api/v1/user/admin/logout` | Admin | Logout admin |
| GET | `/api/v1/user/patient/logout` | Patient | Logout patient |

### Appointment Routes
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/v1/appointment/post` | Patient | Book appointment |
| GET | `/api/v1/appointment/getall` | Admin | Get all appointments |
| PUT | `/api/v1/appointment/update/:id` | Admin | Update appointment status |
| DELETE | `/api/v1/appointment/delete/:id` | Admin | Delete appointment |

### Message Routes
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/v1/message/send` | Public | Send message |
| GET | `/api/v1/message/getall` | Admin | Get all messages |

---

## ⚙️ Local Setup

### 1. Clone repository
```bash
git clone https://github.com/YOUR_USERNAME/zee-care.git
cd zee-care
```

### 2. Backend setup
```bash
cd backend
npm install
cp config/config.env.example config/config.env
# Edit config/config.env with your MONGO_URI, JWT_SECRET_KEY, etc.
npm run dev
```

### 3. Frontend setup
```bash
cd ../frontend
npm install
cp .env.example .env
npm run dev
```

### 4. Dashboard setup
```bash
cd ../dashboard
npm install
cp .env.example .env
npm run dev
```

---

## 🌍 Environment Variables

### Backend (`config/config.env`)
```env
PORT=4000
MONGO_URI=mongodb://localhost:27017/
JWT_SECRET_KEY=your_secret_key
JWT_EXPIRES=7d
COOKIE_EXPIRES=7
FRONTEND_URL=http://localhost:5173
DASHBOARD_URL=http://localhost:5174
```

### Frontend & Dashboard (`.env`)
```env
VITE_BACKEND_URL=http://localhost:4000/api/v1
```

---

## 👤 First Admin Setup

Insert an admin manually in MongoDB Compass (`myzeecare.users`):

```json
{
  "firstName": "Super",
  "lastName": "Admin",
  "email": "admin@zeecare.com",
  "phone": "03001234567",
  "nic": "3520212345678",
  "dob": { "$date": "1990-01-15T00:00:00.000Z" },
  "gender": "Male",
  "password": "BCRYPT_HASH_HERE",
  "role": "Admin"
}
```

Generate bcrypt hash:
```bash
node -e "import('bcrypt').then(b=>console.log(b.default.hashSync('admin123',10)))"
```

---

## 📁 Project Structure
```text
zee-care/
├── backend/
├── frontend/
├── dashboard/
├── README.md
└── .gitignore
```

---

## 🔒 Security Features

- Passwords hashed with **bcrypt**.
- JWT stored in **httpOnly cookies**.
- CORS configured for specific origins.
- Protected routes with role-based middleware.
- Input validation via Mongoose schemas.
- `.env` excluded from Git.
- Uploaded files stored locally (placeholder for Cloudinary integration).

---

## 🧪 Testing Flow

1. Login to dashboard as admin.
2. Add a doctor.
3. Register a patient on the website.
4. Login as patient and book an appointment.
5. Approve/reject the appointment in dashboard.
6. Send a contact message from website.
7. View messages in dashboard.

---

## 📜 License

ISC
