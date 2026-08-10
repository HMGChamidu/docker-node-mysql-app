const express = require('express');
const mysql = require('mysql2');

const app = express();
const port = 3000;

// Database Connection Settings
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'db',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'rootpassword',
  database: process.env.DB_NAME || 'test_db'
});

app.get('/', (req, res) => {
  db.query('SELECT 1 + 1 AS solution', (err, results) => {
    if (err) {
      res.status(500).send('Database Connection Error: ' + err.message);
    } else {
      res.send(`🚀 Success! Node.js is connected to MySQL! Math test (1+1): ${results[0].solution}`);
    }
  });
});

app.listen(port, () => {
  console.log(`App running on port ${port}`);
});