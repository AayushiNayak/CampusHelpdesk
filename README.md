# 🎓 CampusHelpdesk – College Helpdesk Ticket Management System

<p align="center">
  <img src="https://img.shields.io/badge/React-Frontend-blue?logo=react" />
  <img src="https://img.shields.io/badge/Node.js-Backend-green?logo=node.js" />
  <img src="https://img.shields.io/badge/Express.js-Framework-black?logo=express" />
  <img src="https://img.shields.io/badge/MongoDB-Database-darkgreen?logo=mongodb" />
  <img src="https://img.shields.io/badge/Status-Completed-success" />
</p>

## 📌 About the Project

**CampusHelpdesk** is a MERN stack-based college helpdesk ticket management system designed to simplify communication between students and the college support team.

Students can raise support tickets for technical, network, account, and infrastructure-related problems. Support agents can manage and resolve tickets, while administrators can monitor all tickets and assign them to agents.

## ✨ Key Features

### 🎓 Student
- Register and securely log in.
- Create support tickets.
- View and track submitted tickets.
- Add comments to tickets.
- Close resolved tickets.

### 🛠️ Support Agent
- View assigned tickets.
- Update ticket status.
- Add comments and communicate with students.
- Track ticket progress.

### 👑 Admin
- View all submitted tickets.
- Monitor ticket statistics.
- Assign tickets to support agents.
- View and manage agent information.

## 📸 Application Screenshots & Outputs

### 🔐 Login Page
<img src="outputs/login.png.png" width="350" alt="Login Page"/>

### 📝 Registration Page
<img src="outputs/registration.png.png" width="350" alt="Registration Page"/>

### 👑 Admin Dashboard
<img src="outputs/admin-dashboard.png.png" width="350" alt="Admin Dashboard"/>

### 🎓 Student Dashboard
<img src="outputs/student-dashboard.png.png" width="350" alt="Student Dashboard"/>

### 🛠️ Agent Dashboard
<img src="outputs/agent-dashboard.png.png" width="350" alt="Agent Dashboard"/>

### ➕ Create New Ticket
<img src="outputs/create-ticket.png.png" width="350" alt="Create Ticket"/>

### 🎫 My Tickets
<img src="outputs/myticket-dashboard.png.png" width="350" alt="My Tickets"/>

## 🔄 Ticket Workflow

```text
Open → In Progress → Resolved → Closed
```

1. Student creates a ticket.
2. Admin assigns the ticket to an agent.
3. Agent works on the issue and updates its status.
4. Student can close the ticket after it is resolved.

## 💻 Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| Node.js | Backend runtime |
| Express.js | REST API |
| MongoDB | Database |
| Mongoose | Database modeling |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Axios | API communication |
| CSS | User interface |

## 📁 Project Structure

```text
CampusHelpdesk/
│
├── client/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── api.js
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│   └── src/
│       ├── config/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── scripts/
│       └── server.js
│
├── outputs/
│   ├── login.png.png
│   ├── registration.png.png
│   ├── admin-dashboard.png.png
│   ├── student-dashboard.png.png
│   ├── agent-dashboard.png.png
│   ├── create-ticket.png.png
│   └── myticket-dashboard.png.png
│
├── README.md
└── .gitignore
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/AayushiNayak/CampusHelpdesk.git
cd CampusHelpdesk
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL shown by Vite, usually:

```text
http://localhost:5173
```

## 🔑 Authentication & Security

- JWT-based authentication.
- Password hashing using bcryptjs.
- Role-based access control.
- Protected frontend routes.
- Backend request validation and error handling.
- Environment variables for sensitive configuration.

## 🧪 Testing Checklist

- [ ] Student registration and login.
- [ ] Admin login.
- [ ] Agent login.
- [ ] Create a new ticket.
- [ ] View tickets based on user role.
- [ ] Assign tickets to agents.
- [ ] Update ticket status.
- [ ] Add comments.
- [ ] Close resolved tickets.


## 👩‍💻 Developed By

**Aayushi Nayak**  
B.Tech – Computer Science and Engineering  
NIST University


---

<p align="center">
  ⭐ If you find this project useful, consider giving it a star!
</p>
