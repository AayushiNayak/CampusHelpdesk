# 🎓 CampusHelpdesk – College Helpdesk Ticket Management System

<p align="center">
  <img src="https://img.shields.io/badge/React-Frontend-blue?logo=react" />
  <img src="https://img.shields.io/badge/Node.js-Backend-green?logo=node.js" />
  <img src="https://img.shields.io/badge/Express.js-Framework-black?logo=express" />
  <img src="https://img.shields.io/badge/MongoDB-Database-green?logo=mongodb" />
  <img src="https://img.shields.io/badge/JavaScript-ES6-yellow?logo=javascript" />
</p>

<p align="center">
  A MERN Stack-based college helpdesk application that simplifies campus issue reporting, ticket tracking, and support management.
</p>

---

## 📌 About the Project

**CampusHelpdesk** is a web-based ticket management system designed to help students report campus-related issues and track their resolution.

Students can raise support tickets, support agents can manage and resolve assigned issues, and administrators can oversee tickets and assign them to agents.

The application provides role-based access, secure authentication, ticket status tracking, and a centralized dashboard.

## ✨ Key Features

### 🎓 Student
- Register and log in securely.
- Create new support tickets.
- Select ticket category and priority.
- View and track submitted tickets.
- Add comments to tickets.
- Close tickets after resolution.

### 🛠️ Support Agent
- View assigned tickets.
- Access ticket details.
- Add comments and updates.
- Update ticket status.
- Track ticket progress.

### 👑 Administrator
- View all submitted tickets.
- Monitor ticket statistics.
- View available support agents.
- Assign tickets to agents.
- Manage ticket workflows.

## 🔄 Ticket Status Workflow

```text
Open → In Progress → Resolved → Closed
```

- **Open:** A new issue has been submitted.
- **In Progress:** An agent is working on the issue.
- **Resolved:** The issue has been addressed.
- **Closed:** The ticket has been closed by the student.

---

## 📸 Application Screenshots & Outputs

### 🔐 Login Page
![Login Page](outputs/login.png.png)

### 📝 Registration Page
![Registration Page](outputs/registration.png.png)

### 👑 Admin Dashboard
![Admin Dashboard](outputs/admin-dashboard.png.png)

### 🎓 Student Dashboard
![Student Dashboard](outputs/student-dashboard.png.png)

### 🛠️ Agent Dashboard
![Agent Dashboard](outputs/agent-dashboard.png.png)

### ➕ Create New Ticket
![Create Ticket](outputs/create-ticket.png.png)

### 🎫 My Tickets
![My Tickets](outputs/myticket-dashboard.png.png)

---

## 💻 Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modeling |
| JavaScript | Application logic |
| Axios | API communication |
| React Router | Frontend navigation |
| JWT | Authentication |
| bcryptjs | Password hashing |
| CSS | UI styling |

## 📂 Project Structure

```text
CampusHelpdesk/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── api.js
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── scripts/
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
├── outputs/
│   ├── admin-dashboard.png.png
│   ├── agent-dashboard.png.png
│   ├── create-ticket.png.png
│   ├── login.png.png
│   ├── myticket-dashboard.png.png
│   ├── registration.png.png
│   └── student-dashboard.png.png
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

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

## 🔐 Security & Validation

- JWT-based authentication.
- Password hashing using bcryptjs.
- Role-based authorization.
- Protected frontend routes.
- Backend request validation.
- Centralized error handling.
- Environment variables for sensitive configuration.

## 🧪 Testing Checklist

- [ ] Student registration and login.
- [ ] Student ticket creation.
- [ ] Student ticket listing.
- [ ] Admin ticket overview.
- [ ] Admin agent assignment.
- [ ] Agent ticket status updates.
- [ ] Ticket comments.
- [ ] Student ticket closure.
- [ ] Protected route access.

## 🚀 Future Enhancements

- Real-time notifications.
- Email notifications for ticket updates.
- Ticket search and filtering.
- File attachments for reported issues.
- Advanced analytics and reporting.

## 👩‍💻 Developer

**Aayushi Nayak**

B.Tech – Computer Science and Engineering  
NIST University

GitHub: [AayushiNayak](https://github.com/AayushiNayak)

Project Repository: [CampusHelpdesk](https://github.com/AayushiNayak/CampusHelpdesk)

---

<p align="center">
  ⭐ If you find this project useful, consider giving it a star!
</p>

<p align="center">
  **Built with ❤️ using the MERN Stack**
</p>
