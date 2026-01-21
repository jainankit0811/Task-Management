# Task Management Web Application

A full-stack Task Management application built with the MERN stack (MongoDB, Express, React, Node.js). This application features user authentication and complete CRUD operations for tasks.

## Demo
- **Video walkthrough**: https://drive.google.com/file/d/12c_k5DVXqwbQKQEUGl-fzBTdVTE2B9mr/view?usp=sharing

## Screenshots
- Tasks dashboard: ![Task dashboard](frontend/public/Screenshot%202026-01-21%20114455.png)

## Features

### **Frontend**
- **User Authentication**: Login and Signup pages with JWT-based protection.
- **Task Management**: Create, Read, Update, and Delete tasks.
- **Task Toggling**: Mark tasks as complete or incomplete.
- **Responsive Design**: Clean and interactive UI built with React and Vanilla CSS.
- **Protected Routes**: Ensures only authenticated users can access their tasks.

### **Backend**
- **RESTful API**: Clean API structure for users and tasks.
- **Auth Middleware**: JWT verification for secure endpoint access.
- **Data Validation**: Input validation using Mongoose schemas.
- **Error Handling**: Consistent error responses and logging.

---

## Tech Stack

- **Frontend**: React (Vite), React Router DOM, Axios, Lucide React (optional icons).
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Mongoose).
- **Authentication**: JWT (JSON Web Tokens), Bcryptjs.

---

## Project Structure

```text
Task-Management-Web-Application/
├── frontend/             # React application
│   ├── src/
│   │   ├── components/  # Reusable UI components (TaskForm, TaskList, etc.)
│   │   ├── pages/       # Page components (Login, Signup, Tasks)
│   │   ├── services/    # API integration (Axios)
│   │   └── routes/      # Frontend routing & ProtectedRoute
│   └── .env             # Frontend environment variables
├── backend/              # Node.js Express API
│   ├── config/          # Database configuration
│   ├── controllers/     # Route logic (Auth, Tasks)
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API endpoint definitions
│   └── .env             # Backend environment variables
└── README.md             # Project documentation
```

---

## Getting Started

### **1. Backend Setup**
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` folder and add the following:
   ```env
   MONGO_URI=your_mongodb_connection_string
   PORT=5000
   JWT_SECRET=your_secret_key
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```

### **2. Frontend Setup**
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `frontend` folder and add the following:
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   ```
4. Start the frontend development server:
   ```bash
   npm run dev
   ```

---

## API Endpoints

### **Authentication**
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Login user & get token |

### **Tasks**
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks for authenticated user |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |
| PATCH | `/api/tasks/:id/toggle` | Toggle task completion status |

---

## License
This project is licensed under the ISC License.
