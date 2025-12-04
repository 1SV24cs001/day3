const express = require('express');
const multer = require('multer');
const path = require('path');

const app = express();
const port = 3000;

// Set up multer for file uploads
const storage = multer.memoryStorage(); // Store files in memory for simplicity
const upload = multer({ storage: storage });

// Serve static files from the current directory
app.use(express.static(path.join(__dirname)));

// Analyze endpoint
app.post('/analyze', upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No image file provided.' });
    }

    // Check if file is an image
    if (!req.file.mimetype.startsWith('image/')) {
        return res.status(400).json({ error: 'Please select a valid image file.' });
    }

    // Simulate analysis (placeholder)
    setTimeout(() => {
        // Dummy results based on random simulation
        const diseases = ['diabetes', 'heart condition', 'cancer'];
        const randomDisease = diseases[Math.floor(Math.random() * diseases.length)];
        const riskLevel = Math.random() > 0.5 ? 'Low' : 'High';

        res.json({
            potentialSigns: randomDisease,
            riskLevel: riskLevel,
            disclaimer: 'This is simulated data. Please consult a healthcare professional for accurate diagnosis.'
        });
    }, 2000); // Simulate 2-second analysis
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
