# 💬 ChatApp

A full-stack real-time chat application built with **React, Node.js, Express.js, MongoDB, and Socket.IO**. The application provides user authentication, real-time messaging, online/offline status, profile management, and image upload functionality.

##  Live Demo

Live Application: https://chat-app-kaniambiswas.vercel.app/

##  Features

*  User Registration & Login
*  JWT Authentication
*  Real-time messaging
*  Online / Offline user status
*  User profile management
*  Profile picture upload
*  Real-time message updates
*  Protected routes
*  MongoDB database
*  Cloudinary image storage
*  Responsive chat interface
*  Vercel deployment

---

##  Tech Stack

### Frontend

* React.js
* Vite
* JavaScript
* CSS
* Context API
* Axios
* Socket.IO Client

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* Socket.IO
* JWT
* Cloudinary

### Tools

* Git
* GitHub
* Vercel
* VS Code

---

##  Project Structure

```text
chatApp/
│
├── client/
│   │
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── ChatContext.jsx
│   │
│   ├── public/
│   │
│   ├── src/
│   │   ├── assets/
│   │   │
│   │   ├── components/
│   │   │   ├── ChatContainer.jsx
│   │   │   ├── RightSidebar.jsx
│   │   │   └── Sidebar.jsx
│   │   │
│   │   ├── lib/
│   │   │   └── utils.js
│   │   │
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   └── ProfilePage.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.js
│
├── server/
│   │
│   ├── controller/
│   │   ├── messageController.js
│   │   └── userController.js
│   │
│   ├── lib/
│   │   ├── cloudinary.js
│   │   ├── db.js
│   │   └── utils.js
│   │
│   ├── middleware/
│   │
│   ├── models/
│   │   ├── Message.js
│   │   └── User.js
│   │
│   ├── routes/
│   │   ├── messageRoutes.js
│   │   └── userRoutes.js
│   │
│   ├── .env
│   ├── package.json
│   ├── server.js
│   ├── test.js
│   └── vercel.json
│
├── .gitignore
├── package.json
└── package-lock.json
```

---
 

##  Authentication

The application provides secure user authentication.

### Authentication Flow

```text
User
  ↓
Register / Login
  ↓
Backend validates credentials
  ↓
JWT authentication
  ↓
Authenticated session
  ↓
Protected routes
  ↓
Chat Application
```

Authentication state is managed on the frontend using:

```text
AuthContext.jsx
```

---

##  Real-Time Chat

The application supports real-time communication between users.

Messages are handled through the backend message controller and routes, while the frontend manages chat state using:

```text
ChatContext.jsx
```

### Message Flow

```text
User A
   ↓
Send Message
   ↓
Frontend
   ↓
Backend API
   ↓
Message Controller
   ↓
MongoDB
   ↓
Real-Time Update
   ↓
User B
```

This allows users to receive messages without manually refreshing the page.

---

##  Online / Offline Status

The application tracks user availability and displays the current online/offline state.

The sidebar provides users with a list of available conversations and user status.

---

##  Profile Management

Users can manage their profile through the profile page.

Available functionality includes:

* View profile
* Update profile information
* Upload profile picture
* Display user information

Profile images are stored using **Cloudinary**.

---

##  Database

The application uses **MongoDB** with **Mongoose**.

### Main Models

#### User

Stores information such as:

* User name
* Email
* Password
* Profile image
* User status

#### Message

Stores:

* Sender
* Receiver
* Message content
* Message timestamps

---

##  Cloudinary

Cloudinary is used for handling profile image uploads.

```text
User selects image
       ↓
Frontend
       ↓
Backend
       ↓
Cloudinary
       ↓
Image URL
       ↓
MongoDB
```

---

##  Frontend Pages

### Home Page

Main chat interface containing:

* Sidebar
* Chat container
* Right sidebar

### Login Page

Handles:

* User login
* Account creation

### Profile Page

Allows users to manage their profile information and profile image.

---

##  Installation

### 1. Clone the Repository

```bash
git clone https://github.com/kaniambiswas/chatApp.git
cd chatApp
```

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

### 3. Install Backend Dependencies

```bash
cd ../server
npm install
```

---

##  Environment Variables

Create a `.env` file inside the `client` and `server` directories according to your application configuration.

Example backend variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

**Never upload `.env` files to GitHub.**

---

##  Run Locally

### Start Backend

```bash
cd server
npm run server
```

### Start Frontend

Open another terminal:

```bash
cd client
npm run dev
```

Then open the local URL provided by Vite.

---

##  Security

Sensitive files and dependencies should not be committed to the repository.

The following should be ignored:

```text
node_modules/
.env
```

Never expose:

* MongoDB credentials
* JWT secrets
* Cloudinary API secrets
* Private API keys

---

##  Key Concepts Demonstrated

This project demonstrates practical experience with:

* Full-stack development
* React component architecture
* Context API
* REST APIs
* JWT authentication
* Protected routes
* MongoDB & Mongoose
* Real-time communication
* Socket.IO
* Cloudinary
* File uploads
* API integration
* Git & GitHub
* Vercel deployment

---

##  Future Improvements

Potential improvements for the project:

* Group chats
* Message read receipts
* Typing indicators
* Message deletion
* Message search
* Emoji support
* File and document sharing
* Push notifications
* Voice/video calling
* Dark/light theme


---

##  Support

If you find this project useful, consider giving the repository a ⭐ on GitHub.
