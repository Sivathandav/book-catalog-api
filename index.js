// const express = require('express');
// const dotenv = require('dotenv');
// const connectDB = require('./config/db');

// dotenv.config();
// connectDB();

// const app = express();
// app.use(express.json());

// // Routes
// app.use('/api/users', require('./routes/userRoutes'));
// app.use('/api/books', require('./routes/bookRoutes'));

// // Error handling for unknown endpoints
// app.use((req, res) => {
//   res.status(404).json({ message: 'Endpoint not found' });
// });

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));



const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();         // Load environment variables from .env
connectDB();             // Connect to MongoDB

const app = express();

app.use(express.json()); // Middleware to parse JSON bodies

// Import routes
const userRoutes = require('./routes/userRoutes');
const bookRoutes = require('./routes/bookRoutes');

// Mount routes with route prefixes
app.use('/api/users', userRoutes);
app.use('/api/books', bookRoutes);

// Handle undefined routes with 404 response
app.use((req, res) => {
  res.status(404).json({ message: 'Endpoint not found' });
});

// Start server and listen on PORT from env or 5000 by default
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
