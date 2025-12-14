const express = require('express');
const connectDB = require('./config/db');
const dotenv = require('dotenv');
const cors = require('cors');

// Load environment variables
dotenv.config();

// Connect to the database
connectDB();

const app = express();

// Init Middleware
app.use(express.json({ extended: false }));
app.use(cors()); 

// Define Routes
const authRoutes = require('./routes/auth');
const profileRoutes = require('./routes/profile');

// Basic check route
app.get('/', (req, res) => res.send('API Running'));

// Mount API Routes
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);

// Set the port
const PORT = process.env.PORT || 5000;

// Start the server
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));