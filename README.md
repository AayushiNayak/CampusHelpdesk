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
- View agent information.

## 📸 Application Screenshots

### 🔐 Login Page
![CampusHelpdesk Login Page](./outputs/login.png.png)

### 🎓 Student Dashboard
![Student Dashboard](./outputs/student-dashboard.png.png)

### 🛠️ Agent Dashboard
![Agent Dashboard](./outputs/agent-dashboard.png.png)

### 👑 Admin Dashboard
![Admin Dashboard](./outputs/admin-dashboard.png.png)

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
├── CODE0_DEVELOPMENT_LOG.md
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

### 👑 Create the Admin Account

After creating the `.env` file, run the following command inside the `server` directory:

```bash
npm run seed
```

This executes the admin seed script and creates the initial administrator account.

**Local test login:**

- **Email:** `admin@campushelpdesk.local`
- **Password:** `ChangeMe123!`

Use these credentials to log in and test the admin dashboard, ticket management, and agent assignment.

**Note:** These are development/testing credentials. Do not use the default password in a production deployment.

### Start the Backend

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal from the project root:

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

## 👤 Agent Account Setup for Reviewers

CampusHelpdesk supports three user roles:

- Student
- Agent
- Admin

Public registration creates student accounts. To test the agent workflow:

1. Start the application and register a new account through the registration page.
2. Open your MongoDB Atlas dashboard.
3. Navigate to your CampusHelpdesk database and open the `Users` collection.
4. Find the newly registered account using its email address.
5. Edit its `role` field from `student` to `agent`.
6. Save the document.
7. Log out and log in again using that account.

The account can now be used to test the agent dashboard, assigned tickets, comments, and ticket status updates.

**Note:** Agent creation through the application interface is not currently implemented. This database setup is a workaround for reviewer testing.

## 🤖 AI-Assisted Development – Code0

Code0 was used during the development of CampusHelpdesk to support project understanding, code review, debugging, and frontend-backend integration analysis.

### Development Activities

**1. Project Architecture Analysis**

- **How Code0 helped:** Analyzed the MERN project structure, frontend components, backend routes, MongoDB models, authentication flow, and overall application architecture.
- **What I verified:** Reviewed the project folders, frontend pages, backend files, and API structure.
- **Outcome:** Gained a clearer understanding of the application architecture and how its components communicate.

**2. Backend Code Review**

- **How Code0 helped:** Reviewed ticket routes, database schemas, authentication middleware, and error handling. Identified mismatches in comment and activity field names.
- **What I verified:** Checked the Comment and Ticket schemas against the backend route implementation. Tested comment submission and ticket activity through the application.
- **Outcome:** Corrected the comment author field and activity fields to match the database schema.

**3. Frontend–Backend Integration Review**

- **How Code0 helped:** Analyzed frontend API calls, ticket permissions, agent assignment, comments, and ticket status updates.
- **What I verified:** Tested student, admin, and agent workflows, including ticket creation, agent assignment, comments, and status updates.
- **Outcome:** Improved frontend-backend integration and confirmed that the main role-based workflows were functioning.

For detailed documentation, see [CODE0_DEVELOPMENT_LOG.md](./CODE0_DEVELOPMENT_LOG.md).

## ⚠️ Known Limitations

- Agent accounts must currently be created or configured directly in the MongoDB database.
- There is no password-change or password-reset option, including for the seeded admin account.
- The API address is currently fixed to `http://localhost:5000`.
- Automated tests have not been implemented; application workflows were tested manually.
- Updates appear after reloading the page; real-time notifications are not implemented.
- The notification bell is currently a placeholder.
- An expired session does not automatically log the user out.
- The login page layout still needs further UI refinement.

## 🧪 Testing Checklist

- [x] Student registration and login.
- [x] Admin login.
- [x] Agent login.
- [x] Create a new ticket.
- [x] View tickets based on user role.
- [x] Assign tickets to agents.
- [x] Update ticket status.
- [x] Add comments.
- [x] Close resolved tickets.

## 👩‍💻 Developed By

**Aayushi Nayak**  
B.Tech – Computer Science and Engineering  
NIST University

---

<p align="center">
  ⭐ If you find this project useful, consider giving it a star!
</p>
