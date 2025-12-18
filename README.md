# Hospital Management System (HMS)

A modern, comprehensive web-based application for managing hospital operations. This project streamlines the management of patients, doctors, appointments, medical records, and billing through a user-friendly interface and a robust backend.

## 🚀 Overview

The **Hospital Management System** is designed to digitize administrative tasks in a healthcare facility. It separates concerns between the client (Frontend) and the server (Backend), communicating via a RESTful API. The data is persisted in a MySQL relational database.

### Key Capabilities
*   **Dashboard**: Real-time overview of hospital statistics (Total Patients, Doctors, Appointments, Earnings).
*   **Patient Management**: Registration and record-keeping for patients.
*   **Doctor Management**: Managing doctor profiles, specializations, and availability.
*   **Appointment Scheduling**: Booking and tracking appointments.
*   **Medical Records**: Digital storage of diagnoses and treatment plans.
*   **Billing System**: Tracking payments, invoices, and financial status.
*   **Department/Room Management**: Basic tracking of hospital resources.

---

## 🛠️ Tech Stack

### Frontend (Client)
*   **Framework**: [React](https://react.dev/) (bootstrapped with [Vite](https://vitejs.dev/))
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/) for responsive, utility-first design.
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **HTTP Client**: [Axios](https://axios-http.com/)
*   **Charts**: [Recharts](https://recharts.org/) for data visualization.
*   **PDF Generation**: [jsPDF](https://github.com/parallax/jsPDF) for reports/bills.

### Backend (Server)
*   **Runtime**: [Node.js](https://nodejs.org/)
*   **Framework**: [Express.js](https://expressjs.com/)
*   **Database Interface**: [MySQL2](https://github.com/sidorares/node-mysql2) (Raw Queries & Drivers)
*   **Security**: `helmet` (Headers), `cors` (Cross-Origin), `bcryptjs` (Hashing - *pending integration*), `jsonwebtoken` (Auth Tokens).
*   **Logging**: `morgan`

### Database
*   **System**: MySQL
*   **Schema**: Relational model including `doctors`, `patients`, `appointments`, `medical_records`, `billing`, etc.

---

## 📋 Prerequisites

Before running the project, ensure you have the following installed:
1.  **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
2.  **MySQL Server** - [Download](https://dev.mysql.com/downloads/installer/) (Ensure the service is running).

---

## ⚙️ Installation & Setup

### 1. Database Setup
1.  Open your MySQL Client (Workbench, Command Line, or phpMyAdmin).
2.  Locate `database/schema.sql` in the project root.
3.  Execute the script to create the database and tables.
    *   *Note: This script will drop existing tables named `doctors`, `patients`, etc., and re-create them with sample data.*

### 2. Backend Setup
1.  Navigate to the server directory:
    ```bash
    cd server
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  **Environment Configuration**:
    Create a `.env` file in the `server` folder with your MySQL credentials:
    ```env
    PORT=5000
    DB_HOST=localhost
    DB_USER=root
    DB_PASS=your_mysql_password
    DB_NAME=hospital_management
    JWT_SECRET=supersecretkey123
    ```
    *(Replace `your_mysql_password` with your actual MySQL root password).*

4.  Start the Server:
    ```bash
    npm run dev
    ```
    *You should see: `Server running on port 5000` and `MySQL Database connected successfully`.*

### 3. Frontend Setup
1.  Open a new terminal and navigate to the client directory:
    ```bash
    cd client
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the Development Server:
    ```bash
    npm run dev
    ```
4.  Open your browser and visit the URL shown (typically `http://localhost:5173`).

---

## 📖 Project Structure

```
DB_Project/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components (Layout, Sidebar, etc.)
│   │   ├── pages/          # Main Page Views (Dashboard, Patients, etc.)
│   │   ├── App.jsx         # Main Application Component & Routing
│   │   └── main.jsx        # Entry point
│   ├── index.css           # Global Styles (Tailwind imports)
│   └── package.json
│
├── server/                 # Express Backend
│   ├── controllers/        # Logic for handling requests
│   ├── routes/             # API Route definitions
│   ├── db.js               # Database connection configuration
│   ├── index.js            # Server entry point
│   └── package.json
│
├── database/
│   └── schema.sql          # SQL Script for DB creation and seeding
│
└── README.md               # Project Documentation
```

---

## ⚠️ Known Issues / Notes
*   **Authentication**: The current schema simplification removed the `users` table. The `authController` may reference this missing table. Currently, the Frontend redirects directly to the Dashboard for demonstration purposes. Future updates will integrate specific Doctor/Patient logins.
*   **Database Sync**: Ensure your MySQL service is running before starting the Node server.

## 🤝 Contributing
Feel free to fork the repository and submit pull requests. For major changes, please open an issue first to discuss what you would like to change.

## 📄 License
This project is open-source and available for educational and development purposes.
