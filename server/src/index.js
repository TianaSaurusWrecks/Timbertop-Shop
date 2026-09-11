// Import Express
const express = require('express');

// Create an Express application
const app = express();

// Set the PORT
const PORT = 3000;

// Test route
app.get('/', (req, res) => {
    res.send('Timbertop United API is running!');
});

// Start the Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

// Middleware - preparing for CRUD operations 
app.use(express.json());