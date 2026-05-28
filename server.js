 const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors()); // Allows frontend to securely talk to the server backend
app.use(express.json()); // Parses incoming JSON data payloads

// Mock Database Array (Stores incoming contact forms dynamically in memory)
const submissionDatabase = [];

// API Endpoint to process form submissions
app.post('/api/submit', (req, res) => {
    const { name, email, message } = req.body;

    // Server-Side Validation Check
    if (!name || !email || !message) {
        return res.status(400).json({ error: 'All fields are required.' });
    }

    const newSubmission = {
        id: submissionDatabase.length + 1,
        name,
        email,
        message,
        timestamp: new Date()
    };

    // "Save" to database
    submissionDatabase.push(newSubmission);

    console.log('--- New Form Received ---');
    console.log(newSubmission);
    console.log(`Total database entries: ${submissionDatabase.length}`);

    // Return successful response back to client 
    return res.status(200).json({ message: 'Form Submitted Successfully' });
});

// Start backend listener
app.listen(PORT, () => {
    console.log(`Backend server is running live on http://localhost:${PORT}`);
});