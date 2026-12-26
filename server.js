const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Serve static files from the current directory
app.use(express.static(__dirname));

// Route for the home page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start the server, moving to the next port while one is in use
function start(port) {
    app.listen(port, () => {
        console.log(`Open http://localhost:${port} to play the blackjack game!`);
    }).on('error', (err) => {
        if (err.code === 'EADDRINUSE' && port < PORT + 20) {
            console.log(`Port ${port} is busy, trying port ${port + 1} instead...`);
            start(port + 1);
        } else {
            console.error('Error starting server:', err);
            process.exitCode = 1;
        }
    });
}

start(PORT);
