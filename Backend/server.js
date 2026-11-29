const express = require('express');
const http = require('http');
const path = require('path');
const fs = require('fs');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan');
const { Server } = require('socket.io');

// Load environment variables (from Backend/.env or process root)
dotenv.config({ path: path.join(__dirname, '.env') });
dotenv.config();

// Connect to Database
const connectDB = require('./config/db');
connectDB();

// Initialize Express App and HTTP Server
const app = express();
const server = http.createServer(app);

// Initialize Socket.io for Real-Time synchronization
const io = new Server(server, {
  cors: {
    origin: '*', // Allow all origins in dev, configurable for production
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true
  }
});

// Attach io to express app so controllers can emit real-time events
app.set('io', io);

io.on('connection', (socket) => {
  console.log(`⚡ [Real-Time Socket Connected]: ${socket.id}`);

  socket.on('disconnect', () => {
    console.log(`🔌 [Real-Time Socket Disconnected]: ${socket.id}`);
  });
});

// Middlewares
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-guest-session-id']
}));

app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Serve uploaded assets statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    uptime: process.uptime(),
    dbConnected: require('mongoose').connection.readyState === 1,
    realtime: 'Socket.IO active',
    endpoints: {
      auth: '/api/auth (register, login, admin-login, me, profile)',
      products: '/api/products (filter, search, sort, crud, bestsellers)',
      categories: '/api/categories (list, crud)',
      collections: '/api/collections (list, crud)',
      orders: '/api/orders (checkout, list, my-orders, status, tracking)',
      returns: '/api/returns (create, list, inspect, status)',
      customers: '/api/customers (list, details)',
      cart: '/api/cart (get, add, update, remove, clear)',
      dashboard: '/api/dashboard/stats',
      newsletter: '/api/newsletter (subscribe, subscribers)',
      upload: '/api/upload'
    }
  });
});

// Mount API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/categories', require('./routes/categoryRoutes'));
app.use('/api/collections', require('./routes/collectionRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/returns', require('./routes/returnRoutes'));
app.use('/api/customers', require('./routes/customerRoutes'));
app.use('/api/cart', require('./routes/cartRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));
app.use('/api/newsletter', require('./routes/newsletterRoutes'));
app.use('/api/upload', require('./routes/uploadRoutes'));

// -------------------------------------------------------------
// Serve Frontends (Option 2: All-in-One single server deployment)
// -------------------------------------------------------------
const adminDistPath = path.join(__dirname, '../Adminside/dist');
const customerDistPath = path.join(__dirname, '../customerside/dist');

// 1. Serve Admin Panel at /admin
app.use('/admin', express.static(adminDistPath));
app.get('/admin', (req, res) => {
  res.redirect('/admin/');
});
app.get('/admin/*', (req, res) => {
  const adminIndex = path.join(adminDistPath, 'index.html');
  if (fs.existsSync(adminIndex)) {
    return res.sendFile(adminIndex);
  }
  res.status(200).json({
    status: 'online',
    project: 'Aleyna Clothing Website - Admin Panel',
    note: 'Admin frontend dist not found. Please run "npm run build" in Adminside directory.'
  });
});

// 2. Serve Customer Store at /
app.use(express.static(customerDistPath));
app.get('*', (req, res, next) => {
  // Pass unhandled API and upload requests to errorHandler
  if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
    return next();
  }
  const customerIndex = path.join(customerDistPath, 'index.html');
  if (fs.existsSync(customerIndex)) {
    return res.sendFile(customerIndex);
  }
  res.status(200).json({
    status: 'online',
    project: 'Aleyna Clothing Website API & Customer Store',
    note: 'Customer frontend dist not found. Please run "npm run build" in customerside directory.',
    version: '1.0.0'
  });
});

// Aleyna Backend Server entrypoint
const { notFound, errorHandler } = require('./middleware/errorHandler');
app.use(notFound);
app.use(errorHandler);

// Start Server with Socket.io attached
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Aleyna Backend Server (with Real-Time Socket.io) running in ${process.env.NODE_ENV || 'development'} mode on http://localhost:${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error(`Unhandled Rejection Error: ${err.message}`);
});

module.exports = { app, server, io };
