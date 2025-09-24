require('dotenv').config();
console.log("JWT_SECRET is", process.env.JWT_SECRET ? "loaded" : "MISSING");
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const bookRoutes = require('./routes/bookRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// connect db
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/book_catalog_db';
connectDB(MONGO_URI);

// routes
app.use('/api/users', userRoutes);
app.use('/api/books', bookRoutes);

// root route
app.get('/', (req, res) => {
  res.json({ success: true, message: 'Book Catalog API is running' });
});

// global 404
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// error handler (fallback)
app.use((err, req, res, next) => {
  console.error(err.stack || err);
  res.status(500).json({ success: false, message: 'Server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
