const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8000;

// Initialize database
require('./config/database');

const authRoutes = require('./routes/auth');
const historyRoutes = require('./routes/history');
const userRoutes = require('./routes/users');

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.json({ message: 'API is running!', version: '1.0.0' });
});

app.use('/api', authRoutes);
app.use('/api/history', historyRoutes);
app.use('/api/users', userRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

// Start the server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📝 Login endpoint: http://localhost:${PORT}/api/login`);
});
