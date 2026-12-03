
require('dotenv').config();

// Import Express
const express = require('express');

// Import the Firestore database connection
const db = require('./config/firebase');

// Import CORS
const cors = require('cors');

// Import product routes
const productRoutes = require('./routes/products');

// Import user routes
const userRoutes = require('./routes/users');

// Create an Express application
const app = express();

// Middleware - allow the server to receive JSON data
app.use(express.json());
app.use(cors());

// Connect product and user routes
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);

// Set the PORT
const PORT = process.env.PORT || 3000;

// Test route
app.get('/', (req, res) => {
    res.send('Timbertop United API is running!');
});

// Export the Express application for Vercel
module.exports = app;

// Start the server locally during development
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}
