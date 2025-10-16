# MERN Todo App - Setup Instructions

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Git

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd mern-todo-dummyjson
```

### 2. Backend Setup
```bash
cd backend
npm install
npm run dev
```
The backend server will start on `http://localhost:4000`

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
The frontend will start on `http://localhost:3000`

### 4. Access the Application
Open your browser and navigate to `http://localhost:3000`

## 🔧 Detailed Setup

### Backend Configuration

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Variables (Optional):**
   Create a `.env` file in the backend directory:
   ```env
   PORT=4000
   DUMMYJSON_BASE=https://dummyjson.com
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

### Frontend Configuration

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Variables (Optional):**
   Create a `.env.local` file in the frontend directory:
   ```env
   NEXT_PUBLIC_API_BASE=http://localhost:4000/api
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

## 🎯 Testing the Application

### Demo Credentials
Use these credentials to test the application:
- **Username:** `kminchelle`
- **Password:** `0lelplR`

### Features to Test

1. **Authentication:**
   - Sign up with new credentials
   - Login with demo credentials
   - Logout functionality

2. **Todo Management:**
   - Create new todos
   - Mark todos as complete/incomplete
   - Delete todos
   - View todo statistics

3. **Auto-Logout Feature:**
   - Wait 10 minutes (or configure custom timeout)
   - See warning popup with 60-second countdown
   - Test "Stay Logged In" button
   - Test "Logout" button
   - Test activity reset during countdown

4. **Settings (Bonus Features):**
   - Click Settings button in header
   - Configure timeout duration (5 min to 2 hours)
   - Enable/disable "Stay signed in" option
   - Save settings and test new timeout

## 🛠️ Development Scripts

### Backend Scripts
```bash
npm start          # Start production server
npm run dev        # Start development server with nodemon
npm test           # Run tests (if implemented)
```

### Frontend Scripts
```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint (if configured)
```

## 📁 Project Structure

```
mern-todo-dummyjson/
├── backend/
│   ├── index.js              # Express server
│   ├── package.json          # Backend dependencies
│   └── .env                  # Environment variables
├── frontend/
│   ├── app/                   # Next.js app directory
│   │   ├── layout.js          # Root layout
│   │   ├── page.js            # Home page
│   │   ├── login/page.js      # Authentication page
│   │   ├── tasks/page.js      # Todo dashboard
│   │   └── globals.css        # Global styles
│   ├── src/
│   │   ├── context/
│   │   │   └── AuthContext.jsx    # Authentication context
│   │   ├── components/
│   │   │   ├── ActivityMonitor.jsx   # Auto-logout component
│   │   │   └── SettingsModal.jsx     # Settings modal
│   │   └── lib/
│   │       └── api.js         # API utilities
│   ├── package.json          # Frontend dependencies
│   └── .env.local            # Frontend environment variables
└── README.md                 # Project documentation
```

## 🔒 Security Features

- JWT token-based authentication
- Protected API routes with Bearer token validation
- Secure token storage in localStorage
- Automatic token cleanup on logout
- CORS configuration for secure cross-origin requests
- Auto-logout with configurable timeout

## 🎨 UI/UX Features

- Modern, responsive design with Tailwind CSS
- Clean todo list interface
- Real-time todo operations
- Statistics display
- Settings modal for customization
- Auto-logout warning with countdown
- Loading states and error handling

## 🚨 Troubleshooting

### Common Issues

1. **Port Already in Use:**
   ```bash
   # Kill process on port 3000 or 4000
   npx kill-port 3000
   npx kill-port 4000
   ```

2. **Module Not Found Errors:**
   ```bash
   # Clear node_modules and reinstall
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **CORS Issues:**
   - Ensure backend is running on port 4000
   - Check that frontend is making requests to correct API base URL

4. **Authentication Issues:**
   - Clear browser localStorage
   - Check that DummyJSON API is accessible
   - Verify backend proxy is working

### Debug Mode

Enable debug logging by adding to your environment variables:
```env
DEBUG=true
```

## 📝 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration

### Todo Management
- `GET /api/todos/user/:userId` - Get user todos
- `POST /api/todos/add` - Add new todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo

### Health Check
- `GET /api/health` - Server health status

## 🎯 Assignment Requirements Checklist

✅ **Backend APIs:**
- DummyJSON API integration for auth and todos
- Express.js backend with proper middleware
- JWT authentication with Bearer tokens
- CRUD operations for todos

✅ **Frontend (Next.js):**
- User authentication (signup and login) using JWT
- Todo list with create, update, delete functionality
- Modern UI with Tailwind CSS
- Responsive design

✅ **Auto-logout Feature:**
- 10-minute inactivity timeout (configurable)
- 60-second countdown warning popup
- "Stay Logged In" and "Logout" buttons
- Activity monitoring (mouse, keyboard, scroll, API calls)
- Session reset on user interaction

✅ **Integration:**
- React frontend connected to Express backend
- Axios for HTTP requests
- JWT authentication for protected routes
- Session timeout management in React

✅ **Bonus Features:**
- Configurable timeout duration (5 min to 2 hours)
- "Stay signed in" option
- Settings modal for user preferences

## 🚀 Deployment

### Backend Deployment
1. Set production environment variables
2. Build and start the server:
   ```bash
   npm start
   ```

### Frontend Deployment
1. Build the application:
   ```bash
   npm run build
   ```
2. Start the production server:
   ```bash
   npm start
   ```

### Environment Variables for Production
```env
# Backend
PORT=4000
DUMMYJSON_BASE=https://dummyjson.com

# Frontend
NEXT_PUBLIC_API_BASE=https://your-backend-domain.com/api
```

## 📞 Support

If you encounter any issues:
1. Check the console for error messages
2. Verify all dependencies are installed
3. Ensure both backend and frontend servers are running
4. Check network connectivity to DummyJSON API

## 🎉 Success!

Your MERN Todo App is now ready to use! Enjoy managing your tasks with the auto-logout feature and customizable settings.
