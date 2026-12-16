<div align="center">

# SplitEase

### Split bills with friends. Without the awkward maths.

A full-stack expense-splitting application for trips, flatmates, dinners, and shared group expenses.

[**Live Demo**](https://splitease-frontend-wad0.onrender.com) · [**Backend API**](https://splitease-backend-1gsn.onrender.com)

![React](https://img.shields.io/badge/Frontend-React-61DAFB?logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/API-Express-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?logo=mongodb&logoColor=white)
![Deployment](https://img.shields.io/badge/Deployed_on-Render-46E3B7?logo=render&logoColor=black)

</div>

---

## Dashboard Preview

<div align="center">
  <img src="screenshots/dashboard-preview.webp" alt="SplitEase dashboard preview showing groups, members, shared expenses and balances" width="100%">
  <sub>Preview of the SplitEase group dashboard.</sub>
</div>

---

## About the Project

SplitEase helps people manage shared expenses without manually calculating who owes whom. Users can create groups, add friends, record expenses, and keep track of balances between members.

The goal is to make shared spending easier to organize and more transparent for everyone in a group.

## Features

- **User authentication** — register and log in to your account.
- **Dashboard** — get an overview of groups, expenses, and balances.
- **Group management** — create and manage groups for trips, homes, dinners, and other activities.
- **Expense tracking** — record shared expenses and view expense details.
- **Expense splitting** — organize how expenses are shared among group members.
- **Friends** — send and manage friend requests.
- **Balance overview** — see amounts owed and amounts to be received.
- **Persistent storage** — application data is stored in MongoDB.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT) |
| API communication | Axios / REST API |
| Deployment | Render |

## Application Architecture

```text
                ┌─────────────────────────┐
                │       User / Browser    │
                └────────────┬────────────┘
                             │
                             ▼
                ┌─────────────────────────┐
                │   React + Vite Frontend │
                │       (Render)          │
                └────────────┬────────────┘
                             │ HTTP / REST API
                             ▼
                ┌─────────────────────────┐
                │   Node.js + Express API │
                │       (Render)          │
                └────────────┬────────────┘
                             │ Mongoose
                             ▼
                ┌─────────────────────────┐
                │       MongoDB           │
                └─────────────────────────┘
```

## Getting Started — Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/Gourabsaha18/SplitEase.git
cd SplitEase
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_strong_random_secret
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm start
```

> If the backend package uses a development script, you can use `npm run dev` instead.

### 3. Set up the frontend

Open a second terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL printed by Vite in your terminal (usually `http://localhost:5173`).

## Deployment

The application is deployed using Render:

- **Frontend:** https://splitease-frontend-wad0.onrender.com
- **Backend:** https://splitease-backend-1gsn.onrender.com

The frontend uses the `VITE_API_URL` environment variable to communicate with the backend. In the deployed frontend, set it to:

```text
https://splitease-backend-1gsn.onrender.com/api
```

The backend should have the following environment variables configured in Render:

```env
NODE_ENV=production
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_strong_random_secret
CLIENT_URL=https://splitease-frontend-wad0.onrender.com
```

Do not commit `.env` files or expose database credentials, JWT secrets, or other private keys.

## Project Structure

```text
SplitEase/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   ├── .env.example
│   └── package.json
│
├── server/                 # Express backend
│   ├── cloudinary/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── utils/
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── screenshots/
│   └── dashboard-preview.webp
└── README.md
```

## Future Improvements

- Real-time notifications for friend and group activity.
- Payment settlement tracking.
- Exportable expense and balance reports.
- Improved mobile and responsive experience.
- More flexible split options, including unequal and percentage-based splits.

## Contributing

Contributions, suggestions, and bug reports are welcome. Feel free to fork the repository and open a pull request.

## Author

**Gourab Saha**

- GitHub: [@Gourabsaha18](https://github.com/Gourabsaha18)

---

<div align="center">
  Made with React, Node.js, Express, and MongoDB.
  <br>
  <strong><a href="https://splitease-frontend-wad0.onrender.com">Explore SplitEase →</a></strong>
</div>
