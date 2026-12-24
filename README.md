# 🎓 CampusHelpdesk
### College Helpdesk & Support Ticket Management System

<p align="center">
  <img src="https://img.shields.io/badge/Project-CampusHelpdesk-6C63FF?style=for-the-badge" />
  <img src="https://img.shields.io/badge/MERN-Stack-00A86B?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Status-Completed-22C55E?style=for-the-badge" />
</p>

<p align="center">
  A role-based college helpdesk platform that simplifies issue reporting, ticket assignment, progress tracking, and communication between students and support teams.
</p>

---

## 📌 About the Project

**CampusHelpdesk** is a full-stack MERN application designed to manage technical and non-technical support requests within a college campus.

Students can report issues, track their ticket status, and communicate with support agents. Administrators can manage support agents, view all tickets, and assign issues. Support agents can handle assigned tickets and update their progress.

The application provides a centralized platform for transparent and organized issue resolution.

## ✨ Key Features

### 👨‍🎓 Student
- Register and log in securely.
- Create support tickets.
- Select ticket category and priority.
- View and track personal tickets.
- Add comments to tickets.
- Close tickets after resolution.

### 🛠️ Support Agent
- Access assigned support tickets.
- View ticket details.
- Update ticket status.
- Communicate through ticket comments.
- Track issue progress.

### 👑 Administrator
- View all submitted tickets.
- Monitor ticket statistics.
- View registered support agents.
- Assign tickets to agents.
- Monitor ticket progress and status.

## 🔄 Ticket Workflow

```text
       Student
          |
          v
    Create Ticket
          |
          v
        Open
          |
          v
     In Progress
          |
          v
      Resolved
          |
          v
       Closed
```

## 🧰 Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| API Communication | Axios, REST APIs |
| Routing | React Router DOM |
| Security | Helmet, Express Rate Limit |
| Development Tools | VS Code, Git, GitHub, Vite |

## 🏗️ Project Structure

```text
CampusHelpdesk/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── Navbar.jsx
│       │   └── ProtectedRoute.jsx
│       │
│       ├── context/
│       │   └── AuthContext.jsx
│       │
│       ├── pages/
│       │   ├── Login.jsx
│       │   ├── Register.jsx
│       │   ├── Dashboard.jsx
│       │   ├── MyTickets.jsx
│       │   ├── NewTicket.jsx
│       │   ├── TicketDetails.jsx
│       │   └── ManageAgents.jsx
│       │
│       ├── api.js
│       ├── App.jsx
│       ├── index.css
│       └── main.jsx
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   │
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   └── errorHandler.js
│   │   │
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── Ticket.js
│   │   │
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── ticketRoutes.js
│   │   │
│   │   ├── scripts/
│   │   │   └── seedAdmin.js
│   │   │
│   │   └── server.js
│   │
│   ├── .env.example
│   └── package.json
│
├── .gitignore
├── CODE0_USAGE.md
└── README.md
```

## ⚙️ Installation & Setup

Follow these instructions to run CampusHelpdesk locally.

### 1. Clone the Repository

```bash
git clone https://github.com/AayushiNayak/CampusHelpdesk.git
```

```bash
cd CampusHelpdesk
```

### 2. Backend Setup

Open the backend directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` directory.

Add your own configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
CLIENT_URL=http://localhost:5173
```

**Important:** Configure your MongoDB connection before starting the backend. Never commit your actual `.env` file.

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal from the main project directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

The backend API runs at:

```text
http://localhost:5000
```

## 🔐 Authentication & User Roles

CampusHelpdesk uses JWT-based authentication and role-based authorization.

| Role | Permissions |
|---|---|
| Student | Create and manage own tickets |
| Agent | View assigned tickets and update progress |
| Admin | View all tickets and manage assignments |

Passwords are hashed using bcryptjs before being stored in MongoDB.

## 📡 API Overview

Base URL: `http://localhost:5000/api`

### Authentication Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a student |
| POST | `/auth/login` | Authenticate user |
| GET | `/auth/me` | Get current user |

### Ticket Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/tickets` | Create a ticket |
| GET | `/tickets` | Retrieve accessible tickets |
| GET | `/tickets/stats` | Get ticket statistics |
| GET | `/tickets/agents` | Retrieve agents (Admin) |
| GET | `/tickets/:id` | Get ticket details |
| PATCH | `/tickets/:id/assign` | Assign ticket to agent |
| PATCH | `/tickets/:id/status` | Update ticket status |
| PATCH | `/tickets/:id/close` | Close resolved ticket |
| POST | `/tickets/:id/comments` | Add a ticket comment |

## 🧪 Testing

The following workflows should be verified before deployment:

- [ ] Student registration and login.
- [ ] Student ticket creation.
- [ ] Ticket listing and details.
- [ ] Admin ticket visibility.
- [ ] Agent listing and ticket assignment.
- [ ] Agent status updates.
- [ ] Student ticket closure.
- [ ] Comment and activity history.
- [ ] Role-based route protection.
- [ ] Validation and error handling.

## 🔒 Security Considerations

- Password hashing with bcryptjs.
- JWT-based authentication.
- Role-based route authorization.
- Protected API endpoints.
- Environment variables for sensitive configuration.
- Helmet security headers.
- Express rate limiting.

## 🚀 Future Enhancements

- Real-time notifications.
- Email alerts for ticket updates.
- Advanced ticket analytics.
- File attachments for issue reporting.
- Search and advanced filtering.
- Deployment with cloud hosting.

## 👩‍💻 Developer

**Aayushi Nayak**

B.Tech – Computer Science and Engineering

GitHub: [@AayushiNayak](https://github.com/AayushiNayak)

## 📄 License

This project is developed for educational and internship assessment purposes.

---

<p align="center">
  ⭐ If you find this project interesting, consider giving the repository a star!
</p>

<p align="center">
  <b>Built with ❤️ using the MERN Stack</b>
</p>
