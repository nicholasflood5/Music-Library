// running:
// 1. Open terminal in backend folder
// 2. Run: npm install express sqlite3 cors
// 3. Run: node server.js
// 4. Open browser: http://localhost:5000/artists

const express = require('express');
const cors = require('cors');
const { initDB } = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

// Initialize database
initDB();

// Routes
app.use('/artists', require('./routes/artists'));
app.use('/albums', require('./routes/albums'));
app.use('/songs', require('./routes/songs'));

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});