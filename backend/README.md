# Task Management REST API

A simple and clean Task Management REST API built with Node.js, Express.js, and MongoDB for internship assessment.

## 🛠️ Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **ES Modules** - Modern JavaScript syntax
- **CORS** - Cross-Origin Resource Sharing enabled

## 📁 Project Structure

```
backend/
├── models/
│   └── Task.js              # Task schema and model
├── routes/
│   └── taskRoutes.js        # API route definitions
├── controllers/
│   └── taskController.js    # Business logic for tasks
├── config/
│   └── db.js               # MongoDB connection
├── index.js                # Main server file
├── .env                    # Environment variables
├── .gitignore             # Git ignore file
└── package.json           # Dependencies and scripts
```

##  Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

### Installation

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   
   Edit the `.env` file with your MongoDB connection string:
   ```env
   MONGO_URI=mongodb://localhost:27017/taskmanagement
   PORT=5000
   ```
   
   For MongoDB Atlas, use:
   ```env
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/taskmanagement
   ```

4. **Start the server:**
   ```bash
   npm run dev
   ```
   
   The server will start on `http://localhost:5000`

##  API Endpoints

### Base URL
```
http://localhost:5000/api/tasks
```

### Endpoints Overview

| Method | Endpoint        | Description          |
|--------|----------------|----------------------|
| POST   | `/api/tasks`   | Create a new task    |
| GET    | `/api/tasks`   | Get all tasks        |
| PUT    | `/api/tasks/:id` | Update a task      |
| DELETE | `/api/tasks/:id` | Delete a task      |

---

## 📝 API Examples

### 1. **Create a Task**

**Request:**
```http
POST http://localhost:5000/api/tasks
Content-Type: application/json

{
  "title": "Complete internship assessment",
  "description": "Build a Task Management REST API",
  "status": "pending"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "title": "Complete internship assessment",
    "description": "Build a Task Management REST API",
    "status": "pending",
    "createdAt": "2026-01-20T10:30:00.000Z",
    "updatedAt": "2026-01-20T10:30:00.000Z",
    "__v": 0
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Task title is required and cannot be empty"
}
```

---

### 2. **Get All Tasks**

**Request:**
```http
GET http://localhost:5000/api/tasks
```

**Response (200 OK):**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
      "title": "Complete internship assessment",
      "description": "Build a Task Management REST API",
      "status": "completed",
      "createdAt": "2026-01-20T10:30:00.000Z",
      "updatedAt": "2026-01-20T11:45:00.000Z",
      "__v": 0
    },
    {
      "_id": "65a1b2c3d4e5f6g7h8i9j0k2",
      "title": "Study MongoDB",
      "description": "Learn MongoDB basics and Mongoose",
      "status": "pending",
      "createdAt": "2026-01-20T09:15:00.000Z",
      "updatedAt": "2026-01-20T09:15:00.000Z",
      "__v": 0
    },
    {
      "_id": "65a1b2c3d4e5f6g7h8i9j0k3",
      "title": "Review Express.js documentation",
      "description": "",
      "status": "pending",
      "createdAt": "2026-01-20T08:00:00.000Z",
      "updatedAt": "2026-01-20T08:00:00.000Z",
      "__v": 0
    }
  ]
}
```

---

### 3. **Update a Task**

**Request:**
```http
PUT http://localhost:5000/api/tasks/65a1b2c3d4e5f6g7h8i9j0k1
Content-Type: application/json

{
  "status": "completed",
  "description": "Successfully built the API"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": {
    "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "title": "Complete internship assessment",
    "description": "Successfully built the API",
    "status": "completed",
    "createdAt": "2026-01-20T10:30:00.000Z",
    "updatedAt": "2026-01-20T12:00:00.000Z",
    "__v": 0
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Task not found with the provided ID"
}
```

**Error Response (400 Bad Request - Invalid ID):**
```json
{
  "success": false,
  "message": "Invalid task ID format"
}
```

---

### 4. **Delete a Task**

**Request:**
```http
DELETE http://localhost:5000/api/tasks/65a1b2c3d4e5f6g7h8i9j0k1
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Task deleted successfully",
  "data": {
    "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "title": "Complete internship assessment",
    "description": "Successfully built the API",
    "status": "completed",
    "createdAt": "2026-01-20T10:30:00.000Z",
    "updatedAt": "2026-01-20T12:00:00.000Z",
    "__v": 0
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Task not found with the provided ID"
}
```

---

## 🧪 Testing with cURL

### Create a Task
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"My first task","description":"This is a test task","status":"pending"}'
```

### Get All Tasks
```bash
curl http://localhost:5000/api/tasks
```

### Update a Task
```bash
curl -X PUT http://localhost:5000/api/tasks/YOUR_TASK_ID \
  -H "Content-Type: application/json" \
  -d '{"status":"completed"}'
```

### Delete a Task
```bash
curl -X DELETE http://localhost:5000/api/tasks/YOUR_TASK_ID
```

---

##  Features

- ✨ Clean and organized code structure
- 📝 Comprehensive comments and documentation
-  Input validation (title required, non-empty)
- 🔍 Proper HTTP status codes
- ❌ Error handling for invalid IDs and server errors
- 🔄 Automatic timestamps (createdAt, updatedAt)
- 🌐 CORS enabled for frontend integration
- 🎯 RESTful API design principles

---

## 🎯 Task Schema

```javascript
{
  title: String (required, trimmed),
  description: String (optional, default: ""),
  status: String (enum: ["pending", "completed"], default: "pending"),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

---

## 🔧 NPM Scripts

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

---

## 📌 Notes

- No authentication implemented (as per requirements)
- Simple and internship-level implementation
- Uses async/await for all database operations
- MongoDB connection with Mongoose
- ES Modules syntax throughout

---

## 🐛 Common Issues

### MongoDB Connection Error
Make sure MongoDB is running:
```bash
# For local MongoDB
sudo systemctl start mongod  # Linux
brew services start mongodb-community  # macOS
```

### Port Already in Use
Change the PORT in `.env` file or kill the process using port 5000:
```bash
lsof -ti:5000 | xargs kill -9  # macOS/Linux
```

---

## 📚 Resources

- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)

---

## 👨‍💻 Author

Built for internship assessment - Task Management REST API

---

**Happy Coding! 🚀**
