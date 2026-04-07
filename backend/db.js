const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'guluccas123',
  database: 'imobiliaria'
});

connection.connect(err => console.log(err || 'MySQL conectado'));
module.exports = connection;

