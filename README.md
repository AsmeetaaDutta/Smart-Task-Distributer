
# Project Title

A brief description of what this project does and who it's for

📦 FINAL PROJ — Full Stack Application
This project contains a MERN stack web application with the following structure:

nginx
Copy
Edit
FINAL PROJ/
├── Backend/
│   └── server/              # Express + MongoDB backend
├── Frontend/
    └── client/              # React + Vite + Tailwind frontend
🛠 Prerequisites
Node.js v16+ (check with node -v)

MongoDB (local or Atlas)

Optional: Postman for testing APIs

🚀 Backend Setup
📁 Path: Backend/server
1. Install dependencies
bash
Copy
Edit
cd Backend/server
npm install
2. Configure environment variables
Create a .env file inside Backend/server/ and add:

env
Copy
Edit
PORT=5000
MONGO_URI=mongodb://localhost:27017/LOGIN
JWT_SECRET=your_jwt_secret_key
Replace MONGO_URI with your MongoDB connection string if using Atlas.

3. Run the server
bash
Copy
Edit
npm start
Server will start on http://localhost:5000

💻 Frontend Setup
📁 Path: Frontend/client
1. Install dependencies
bash
Copy
Edit
cd Frontend/client
npm install
2. Start the development server
bash
Copy
Edit
npm run dev
Frontend will start on http://localhost:5173

🌐 Connecting Frontend and Backend
Update the frontend API base URL in your frontend source code (usually in src/services/ or src/api.js) to point to the backend server:

js
Copy
Edit
const BASE_URL = "http://localhost:5000/api"; // Example
📂 Folder Structure (Simplified)
pgsql
Copy
Edit
Backend/
└── server/
    ├── controllers/
    ├── models/
    ├── routes/
    ├── middlewares/
    ├── utils/
    ├── app.js / server.js
    └── .env

Frontend/
└── client/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── services/
    │   └── App.jsx
    ├── public/
    ├── tailwind.config.js
    ├── vite.config.js
    └── package.json
🧪 Testing
Use Postman or your frontend to test APIs.

MongoDB should be running locally or remotely.