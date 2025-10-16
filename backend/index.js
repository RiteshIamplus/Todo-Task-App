const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');
const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 4000;
const DUMMYJSON_BASE = process.env.DUMMYJSON_BASE || 'https://dummyjson.com';
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// File paths for persistence
const DATA_DIR = path.join(__dirname, 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const TODOS_FILE = path.join(DATA_DIR, 'todos.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Load data from files or initialize with defaults
let users = new Map();
let todos = new Map();

// Load users from file
if (fs.existsSync(USERS_FILE)) {
  try {
    const fileContent = fs.readFileSync(USERS_FILE, 'utf8');
    // Clean the content to remove any invalid characters
    const cleanContent = fileContent.replace(/[\u0000-\u001F\u007F-\u009F]/g, '');
    const usersData = JSON.parse(cleanContent);
    users = new Map(Object.entries(usersData));
    console.log('Users loaded from file successfully');
  } catch (error) {
    console.error('Error loading users:', error);
    console.log('Initializing with default users...');
    // Initialize with demo users if file is corrupted
    users.set('kminchelle', {
      id: '1',
      username: 'kminchelle',
      email: 'kminchelle@example.com',
      firstName: 'Kminchelle',
      lastName: 'User',
      password: '0lelplR'
    });

    users.set('emilys', {
      id: '2',
      username: 'emilys',
      email: 'emilys@example.com',
      firstName: 'Emilys',
      lastName: 'User',
      password: 'emilyspass'
    });

    users.set('atuny0', {
      id: '3',
      username: 'atuny0',
      email: 'atuny0@example.com',
      firstName: 'Atuny0',
      lastName: 'User',
      password: '9uQFF1Lh'
    });

    saveUsers();
  }
} else {
  // Initialize with demo users
  users.set('kminchelle', {
    id: '1',
    username: 'kminchelle',
    email: 'kminchelle@example.com',
    firstName: 'Kminchelle',
    lastName: 'User',
    password: '0lelplR'
  });

  users.set('emilys', {
    id: '2',
    username: 'emilys',
    email: 'emilys@example.com',
    firstName: 'Emilys',
    lastName: 'User',
    password: 'emilyspass'
  });

  users.set('atuny0', {
    id: '3',
    username: 'atuny0',
    email: 'atuny0@example.com',
    firstName: 'Atuny0',
    lastName: 'User',
    password: '9uQFF1Lh'
  });

  saveUsers();
}

// Load todos from file
if (fs.existsSync(TODOS_FILE)) {
  try {
    const fileContent = fs.readFileSync(TODOS_FILE, 'utf8');
    // Clean the content to remove any invalid characters
    const cleanContent = fileContent.replace(/[\u0000-\u001F\u007F-\u009F]/g, '');
    const todosData = JSON.parse(cleanContent);
    todos = new Map(Object.entries(todosData));
    console.log('Todos loaded from file successfully');
  } catch (error) {
    console.error('Error loading todos:', error);
    console.log('Initializing with empty todos...');
    todos = new Map();
  }
}

// Helper functions to save data to files
function saveUsers() {
  try {
    const usersObj = Object.fromEntries(users);
    fs.writeFileSync(USERS_FILE, JSON.stringify(usersObj, null, 2));
  } catch (error) {
    console.error('Error saving users:', error);
  }
}

function saveTodos() {
  try {
    const todosObj = Object.fromEntries(todos);
    fs.writeFileSync(TODOS_FILE, JSON.stringify(todosObj, null, 2));
  } catch (error) {
    console.error('Error saving todos:', error);
  }
}

// Demo users are now initialized in the file loading section above

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Auth middleware to check Bearer token
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  console.log('Auth header:', authHeader);
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    console.log('No valid authorization header found');
    return res.status(401).json({ error: 'No valid authorization header found' });
  }
  
  const token = authHeader.substring(7); // Remove 'Bearer ' prefix
  console.log('Token:', token);
  console.log('JWT_SECRET:', JWT_SECRET);
  
  try {
    // Decode JWT token
    const decoded = jwt.verify(token, JWT_SECRET);
    console.log('Decoded token:', decoded);
    req.user = decoded; // Add user info to request
    req.token = token;
    next();
  } catch (error) {
    console.log('Token verification error:', error.message);
    return res.status(401).json({ error: 'Invalid token' });
  }
};

// Auth Routes
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // Sanitize input - trim whitespace
    const sanitizedUsername = username?.trim();
    const sanitizedPassword = password?.trim();
    
    console.log('Attempting login for:', sanitizedUsername);
    
    // First, try to find user in our local storage
    const localUser = users.get(sanitizedUsername);
    if (localUser && localUser.password === sanitizedPassword) {
      // User found in local storage, generate JWT token
      const token = jwt.sign(
        { 
          id: localUser.id, 
          username: localUser.username 
        },
        JWT_SECRET,
        { expiresIn: '24h' }
      );
      
      console.log('Login successful for local user:', sanitizedUsername);
      res.json({
        id: localUser.id,
        username: localUser.username,
        email: localUser.email,
        firstName: localUser.firstName,
        lastName: localUser.lastName,
        token: token
      });
      return;
    }
    
    // If not found locally, try DummyJSON API (for demo users)
    try {
      const response = await axios.post(`${DUMMYJSON_BASE}/auth/login`, {
        username: sanitizedUsername,
        password: sanitizedPassword
      });
      
      console.log('Login successful for DummyJSON user:', sanitizedUsername);
      res.json(response.data);
    } catch (dummyError) {
      console.log('DummyJSON login failed, checking if user exists locally');
      
      // If DummyJSON fails, check if user exists but password is wrong
      if (localUser) {
        res.status(400).json({
          error: 'Invalid password. Please check your password.'
        });
      } else {
        res.status(404).json({
          error: 'User not found. Please check your username or sign up first.'
        });
      }
    }
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      error: 'Login failed. Please try again.'
    });
  }
});

app.post('/api/auth/signup', async (req, res) => {
  try {
    const userData = req.body;
    
    // Sanitize input - trim whitespace from username and email
    const sanitizedUserData = {
      ...userData,
      username: userData.username?.trim(),
      email: userData.email?.trim(),
      firstName: userData.firstName?.trim(),
      lastName: userData.lastName?.trim()
    };
    
    console.log('Creating user:', sanitizedUserData.username);
    
    // Check if user already exists
    if (users.has(sanitizedUserData.username)) {
      return res.status(400).json({
        error: 'Username already exists. Please choose a different username.'
      });
    }
    
    // Create user ID
    const userId = Date.now().toString();
    
    // Store user in local storage
    const newUser = {
      id: userId,
      username: sanitizedUserData.username,
      email: sanitizedUserData.email,
      firstName: sanitizedUserData.firstName,
      lastName: sanitizedUserData.lastName,
      password: sanitizedUserData.password // In production, hash this password!
    };
    
    users.set(sanitizedUserData.username, newUser);
    saveUsers(); // Save to file
    
    console.log('User created successfully in local storage:', newUser);
    
    // Generate JWT token for auto-login
    const token = jwt.sign(
      { 
        id: newUser.id, 
        username: newUser.username 
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    console.log('Auto-login successful for new user');
    res.json({
      id: newUser.id,
      username: newUser.username,
      email: newUser.email,
      firstName: newUser.firstName,
      lastName: newUser.lastName,
      token: token
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({
      error: 'Signup failed. Please try again.'
    });
  }
});

// Todo Routes (Protected)
app.get('/api/todos/user/:userId', authMiddleware, async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Get todos for this user from local storage
    const userTodos = Array.from(todos.values()).filter(todo => todo.userId === userId);
    
    res.json({
      todos: userTodos,
      total: userTodos.length,
      skip: 0,
      limit: userTodos.length
    });
  } catch (error) {
    console.error('Get todos error:', error);
    res.status(500).json({
      error: 'Failed to fetch todos'
    });
  }
});

app.post('/api/todos/add', authMiddleware, async (req, res) => {
  try {
    const todoData = req.body;
    const userId = req.user.id; // Get user ID from JWT token
    
    // Create new todo
    const newTodo = {
      id: Date.now().toString(),
      todo: todoData.todo,
      completed: todoData.completed || false,
      userId: userId,
      createdAt: new Date().toISOString()
    };
    
    // Store todo in local storage
    todos.set(newTodo.id, newTodo);
    saveTodos(); // Save to file
    
    console.log('Todo added:', newTodo);
    res.json(newTodo);
  } catch (error) {
    console.error('Add todo error:', error);
    res.status(500).json({
      error: 'Failed to add todo'
    });
  }
});

app.put('/api/todos/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const todoData = req.body;
    const userId = req.user.id;
    
    // Check if todo exists and belongs to user
    const existingTodo = todos.get(id);
    if (!existingTodo || existingTodo.userId !== userId) {
      return res.status(404).json({
        error: 'Todo not found'
      });
    }
    
    // Update todo
    const updatedTodo = {
      ...existingTodo,
      ...todoData,
      updatedAt: new Date().toISOString()
    };
    
    todos.set(id, updatedTodo);
    saveTodos(); // Save to file
    
    console.log('Todo updated:', updatedTodo);
    res.json(updatedTodo);
  } catch (error) {
    console.error('Update todo error:', error);
    res.status(500).json({
      error: 'Failed to update todo'
    });
  }
});

app.delete('/api/todos/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    
    // Check if todo exists and belongs to user
    const existingTodo = todos.get(id);
    if (!existingTodo || existingTodo.userId !== userId) {
      return res.status(404).json({
        error: 'Todo not found'
      });
    }
    
    // Delete todo
    todos.delete(id);
    saveTodos(); // Save to file
    
    console.log('Todo deleted:', id);
    res.json({
      id: id,
      deleted: true
    });
  } catch (error) {
    console.error('Delete todo error:', error);
    res.status(500).json({
      error: 'Failed to delete todo'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Backend server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Backend server running on port ${PORT}`);
  console.log(`📡 DummyJSON Base URL: ${DUMMYJSON_BASE}`);
});

module.exports = app;
