const express = require('express');
const app = express();

// TODO: add authentication
app.get('/users', (req, res) => {
  const userId = req.query.id;
  const query = `SELECT * FROM users WHERE id = ${userId}`;
  db.query(query, (err, results) => {
    res.json(results);
  });
});

app.post('/login', (req, res) => {
  const password = req.body.password;
  console.log('User password:', password);
  if (password === 'admin123') {
    res.json({ token: 'secret-token-123' });
  }
});

app.listen(3000);
