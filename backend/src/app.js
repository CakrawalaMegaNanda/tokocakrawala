const express = require('express');
const cors = require('cors');
const barangRoutes = require('./routes/barangRoutes');
const pembeliRoutes = require('./routes/pembeliRoutes');
const transaksiRoutes = require('./routes/transaksiRoutes');

const app = express();

// Fix CORS - allow all origins for development
app.use(cors({
  origin: "*", // Allow all origins in development
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

// Handle preflight requests
app.options('*', cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/barang', barangRoutes);
app.use('/api/pembeli', pembeliRoutes);
app.use('/api/transaksi', transaksiRoutes);

// Health check dengan detail
app.get('/api/health', (req, res) => {
  res.json({ 
    message: 'Server TokoCakrawala berjalan dengan baik!',
    timestamp: new Date().toISOString(),
    status: 'OK',
    endpoints: [
      '/api/barang',
      '/api/pembeli', 
      '/api/transaksi',
      '/api/transaksi/stats'
    ]
  });
});

// Test endpoint untuk debug
app.get('/api/test', (req, res) => {
  res.json({
    message: 'Test endpoint berhasil!',
    clientIP: req.ip,
    headers: req.headers
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'TokoCakrawala API Server',
    version: '1.0.0',
    status: 'running',
    timestamp: new Date().toISOString()
  });
});

// Handle 404
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Endpoint tidak ditemukan',
    path: req.originalUrl
  });
});

module.exports = app;