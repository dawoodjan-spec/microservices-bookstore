const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();

module.exports = (db) => {
  router.post('/signup', (req, res) => {
    const { email, password, name } = req.body;
    const hash = bcrypt.hashSync(password, 10);
    db.query('INSERT INTO users (email, password_hash, name) VALUES (?, ?, ?)', [email, hash, name], (err, result) => {
      if (err) return res.status(500).send('Error');
      res.status(201).send({ id: result.insertId });
    });
  });

  router.post('/login', (req, res) => {
    const { email, password } = req.body;
    db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
      if (err || !results.length || !bcrypt.compareSync(password, results[0].password_hash)) {
        return res.status(401).send('Invalid credentials');
      }
      const token = jwt.sign({ id: results[0].id }, 'secret', { expiresIn: '1h' });
      res.send({ token });
    });
  });

  // Similar implementations for /reset-password, /profile/:id (GET/PUT) - omitted for brevity, but include auth middleware using JWT.

  return router;
};