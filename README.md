# 🛡️ Secure User Authentication System

A comprehensive, full-stack user authentication and form management system built with Node.js, Express, and MongoDB. This project provides a robust foundation for building secure web applications with role-based access control and JWT-based authentication.

## ✨ Key Features

- **🔐 Secure Authentication:** Complete registration and login flows using JSON Web Tokens (JWT).
- **🔒 Password Security:** Industry-standard password hashing using `bcryptjs`.
- **🛡️ Protected Routes:** Middleware for validating tokens and securing API endpoints.
- **📄 Form Data Management:** Submit, store, and manage user-submitted forms (Contact, Feedback, Application, Survey) linked to specific users.
- **👥 Role-based Access:** Built-in support for multiple user roles (User/Admin) with tailored permissions.
- **🗃️ Database Integration:** Seamless connection to MongoDB using Mongoose with proper schema validation.
- **🖥️ Responsive UI Frontend:** Includes basic user-friendly HTML/CSS/JS templates for Login, Registration, and Dashboard views.

## 🛠️ Technology Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT (jsonwebtoken), bcryptjs
- **Validation:** express-validator
- **Frontend:** HTML5, Vanilla JavaScript, CSS

## 📋 Prerequisites

Before you begin, ensure you have met the following requirements:
- **Node.js** (v14.0.0 or higher)
- **MongoDB** installed locally, or a **MongoDB Atlas** cluster URI
- **npm** or **yarn** package manager

## 🚀 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd user-auth-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Create a `.env` file in the root directory and add the following variables:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRE=30d
   ```

4. **Start the application**
   ```bash
   # For development (with nodemon)
   npm run dev

   # For production
   npm start
   ```

5. **Access the application**
   Open your browser and navigate to `http://localhost:5000`

## 📡 API Endpoints

### Authentication Routes (`/api/auth`)
- `POST /register` - Register a new user
- `POST /login` - Authenticate user & get token
- `GET /me` - Get current logged-in user profile (Protected)
- `GET /logout` - Log out user

### Form Routes (`/api/forms`)
- `POST /` - Submit a new form (Protected)
- `GET /` - Retrieve user's submitted forms (Protected)

## 📁 Project Structure

```text
user-auth-system/
├── config/
│   └── db.js            # Database connection setup
├── controllers/
│   ├── authController.js # Authentication logic
│   └── formController.js # Form submission logic
├── middleware/
│   ├── auth.js          # Authentication middleware
│   └── error.js         # Error handling middleware
├── models/
│   ├── User.js          # User schema
│   └── FormData.js      # Form data schema
├── public/              # Static HTML/CSS/JS files
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   └── dashboard.html
├── routes/
│   ├── authRoutes.js    # Auth routing
│   └── formRoutes.js    # Form routing
├── .env                 # Environment variables
├── server.js            # Application entry point
└── package.json
```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to check out the issues page on your repository.

## 📝 License

This project is licensed under the MIT License.