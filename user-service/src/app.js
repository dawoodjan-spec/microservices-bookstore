const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const userRoutes = require('./routes/user');

const app = express();
app.use(bodyParser.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST || 'mysql',
  user: 'root',
  password: 'password',
  database: 'users_db'
});

db.connect(err => {
  if (err) throw err;
  console.log('MySQL Connected');
  db.query('CREATE TABLE IF NOT EXISTS users (id INT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(255), password_hash VARCHAR(255), name VARCHAR(255))');
});

app.use('/users', userRoutes(db));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`User Service running on port ${PORT}`));