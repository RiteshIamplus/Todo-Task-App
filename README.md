# MERN Stack Todo App with Auto-Logout & DummyJSON Integration

A full-stack todo application built with the MERN stack, featuring automatic logout functionality and integration with the DummyJSON API for authentication and todo management.

## 🚀 Features

- **Full Authentication System**: Login and signup using DummyJSON API
- **Todo Management**: Create, read, update, and delete todos
- **Auto-Logout**: Automatic session timeout with user activity monitoring
- **Modern UI**: Built with Next.js and Tailwind CSS
- **Real-time Activity Tracking**: Monitors mouse, keyboard, and scroll events
- **Session Warning**: 60-second countdown warning before logout
- **Responsive Design**: Works on desktop and mobile devices

## 🏗️ Architecture

### Backend (Express.js)
- **Port**: 4000
- **Framework**: Express.js with middleware for CORS, body parsing, and authentication
- **API Proxy**: Acts as a proxy to DummyJSON API endpoints
- **Authentication**: Bearer token validation for protected routes
- **Endpoints**:
  - `POST /api/auth/login` - User login
  - `POST /api/auth/signup` - User registration
  - `GET /api/todos/user/:userId` - Get user todos
  - `POST /api/todos/add` - Add new todo
  - `PUT /api/todos/:id` - Update todo
  - `DELETE /api/todos/:id` - Delete todo

### Frontend (Next.js)
- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS for responsive design
- **State Management**: React Context for authentication
- **Activity Monitoring**: Custom component for auto-logout functionality
- **Pages**:
  - `/` - Home page (redirects based on auth status)
  - `/login` - Login and signup page
  - `/tasks` - Todo management dashboard

## 🔧 Auto-Logout Implementation

The auto-logout functionality is implemented through the `ActivityMonitor` component:

### Key Features:
- **Activity Detection**: Monitors multiple user events:
  - `mousedown`, `mousemove`, `keypress`, `scroll`, `touchstart`, `click`
  - Custom `app:api-activity` event for API calls
- **Timeout Configuration**: 
  - 10 minutes of inactivity triggers warning
  - 60-second countdown warning modal
- **User Interaction**: 
  - "Stay Logged In" button resets timer
  - "Logout" button for immediate logout
  - Any activity during countdown resets the timer

### Implementation Details:
```javascript
// Activity events monitored
const activityEvents = [
  'mousedown', 'mousemove', 'keypress', 'scroll', 
  'touchstart', 'click', 'app:api-activity'
];

// Timeout configuration
const INACTIVITY_TIMEOUT = 10 * 60 * 1000; // 10 minutes
const WARNING_COUNTDOWN = 60; // 60 seconds warning
```

## 📦 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### 1. Clone and Setup
```bash
git clone <repository-url>
cd mern-todo-dummyjson
```

### 2. Backend Setup
```bash
cd backend
npm install
npm run dev
```
The backend server will start on `http://localhost:4000`

**Alternative**: Double-click `start-backend.bat` in the project root

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
The frontend will start on `http://localhost:3000`

**Alternative**: Double-click `start-frontend.bat` in the project root

### 4. Quick Start (Windows)
1. Double-click `start-backend.bat` to start the backend
2. Double-click `start-frontend.bat` to start the frontend
3. Open `http://localhost:3000` in your browser

## 🔑 Demo Credentials

Use these credentials to test the application:
- **Username**: `kminchelle`
- **Password**: `0lelplR`

## 🌐 API Integration

### DummyJSON Endpoints Used:
- **Authentication**: `https://dummyjson.com/auth/login`
- **User Registration**: `https://dummyjson.com/users/add`
- **User Todos**: `https://dummyjson.com/users/{id}/todos`
- **Todo Management**: `https://dummyjson.com/docs/todos`

### Backend Proxy Implementation:
The Express backend acts as a proxy to DummyJSON API, providing:
- CORS handling for frontend requests
- Bearer token validation
- Error handling and response formatting
- Environment-based configuration

## 🎨 UI/UX Features

### Login/Signup Page:
- Toggle between login and signup modes
- Form validation and error handling
- Demo credentials display
- Loading states and user feedback

### Tasks Dashboard:
- Clean, modern todo list interface
- Real-time todo operations (add, toggle, delete)
- Statistics display (total, completed, pending)
- Responsive design for all screen sizes

### Auto-Logout Modal:
- Warning countdown display
- Clear action buttons
- Non-intrusive design
- Activity reset on user interaction

## 🔒 Security Features

- JWT token-based authentication
- Protected API routes with Bearer token validation
- Secure token storage in localStorage
- Automatic token cleanup on logout
- CORS configuration for secure cross-origin requests

## 🚨 Challenges & Solutions

### Challenge 1: Activity Monitoring
**Problem**: Detecting user activity across different event types without performance impact.

**Solution**: Implemented efficient event listeners with proper cleanup and debouncing to prevent excessive API calls.

### Challenge 2: Session State Management
**Problem**: Maintaining consistent authentication state across page refreshes and navigation.

**Solution**: Used React Context with localStorage persistence and proper hydration handling.

### Challenge 3: API Integration
**Problem**: Handling CORS and authentication with external DummyJSON API.

**Solution**: Created Express proxy server to handle authentication headers and CORS configuration.

### Challenge 4: Auto-Logout UX
**Problem**: Providing clear feedback and control over session timeout.

**Solution**: Implemented warning modal with countdown and user choice options.

## 🧪 Testing the Auto-Logout

1. **Login** to the application
2. **Wait 10 minutes** without any activity (or modify the timeout in `ActivityMonitor.jsx`)
3. **Warning modal** will appear with 60-second countdown
4. **Test interactions**:
   - Click "Stay Logged In" to reset timer
   - Click "Logout" for immediate logout
   - Move mouse during countdown to reset timer

## 📁 Project Structure

```
mern-todo-dummyjson/
├── backend/
│   ├── index.js          # Express server
│   ├── package.json      # Backend dependencies
│   └── .env              # Environment variables
├── frontend/
│   ├── app/
│   │   ├── layout.js     # Root layout
│   │   ├── page.js       # Home page
│   │   ├── login/page.js # Auth page
│   │   ├── tasks/page.js # Todo dashboard
│   │   └── globals.css   # Global styles
│   ├── src/
│   │   ├── context/
│   │   │   └── AuthContext.jsx # Auth state management
│   │   ├── components/
│   │   │   └── ActivityMonitor.jsx # Auto-logout component
│   │   └── lib/
│   │       └── api.js    # API utilities
│   ├── package.json      # Frontend dependencies
│   └── .env.local        # Frontend environment
└── README.md
```

## 🚀 Deployment Considerations

- Update environment variables for production
- Configure CORS for production domains
- Set up proper error logging and monitoring
- Consider implementing refresh token mechanism
- Add rate limiting for API endpoints

## 📝 License

This project is created for educational purposes and demonstrates modern web development practices with the MERN stack.

---

**Happy Coding! 🎉**
