const express = require('express');
const http = require('http');
const path = require('path');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan');
const { Server } = require('socket.io');

// Load environment variables (including Text.lk SMS & Email settings)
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

// Root Healthcheck & Welcome
app.get('/', (req, res) => {
  res.status(200).json({
    status: 'online',
    project: 'Aleyna Clothing Website Backend API',
    version: '1.0.0',
    documentation: '/api/health',
    realTime: 'Socket.IO enabled',
    timestamp: new Date().toISOString()
  });
});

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
      cart: '/api/cart (get, add, update, remove, clear)',
      dashboard: '/api/dashboard/stats',
      newsletter: '/api/newsletter (subscribe, subscribers)',
      upload: '/api/upload'
    }
  });
});

// Mount Routes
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
