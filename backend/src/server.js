import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import http from 'http';
import cookieParser from 'cookie-parser';

import connectDB from './config/db.js';
import logger from './middleware/logger.js';
import authMiddleware from './middleware/authMiddleware.js';
import { initSocket } from './sockets/socket.js';
import honeypotRoutes from './routes/honeypotRoutes.js';
import statsRoutes from './routes/statsRoutes.js';
import authRoutes from './routes/authRoutes.js';

const app = express();
const server = http.createServer(app);

// Initialize Socket.io
initSocket(server);

// Connect to MongoDB
if (process.env.MONGODB_URI) {
  connectDB();
} else {
  console.error('MONGODB_URI is empty. Please set it in .env file.');
}

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);

// Routes — auth is public, stats are protected, honeypot traps are public
app.use('/api/auth', authRoutes);
app.use('/api/stats', authMiddleware, statsRoutes);
app.use('/', honeypotRoutes);

app.get('/', (req, res) => {
  res.send('HoneyPot Backend is running.');
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ message: 'Internal Server Error' });
});

// Start Server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
