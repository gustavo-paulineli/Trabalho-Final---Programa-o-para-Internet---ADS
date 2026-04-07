const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const db = require('./db');

// ROTAS PESSOA
app.get('/pessoas', (req, res) => {
  db.query('SELECT * FROM pessoa', (err, result) => res.json(result));
});

app.post('/pessoas', (req, res) => {
  const { cpf, nome, telefone, email } = req.body;
  db.query('INSERT INTO pessoa VALUES (?, ?, ?, ?)', [cpf, nome, telefone, email]);
  res.send('Pessoa cadastrada');
});

// ROTAS IMÓVEL
app.get('/imoveis', (req, res) => {
  db.query('SELECT * FROM imovel', (err, result) => res.json(result));
});

app.post('/imoveis', (req, res) => {
  const { titulo, tipo, valor, cpf } = req.body;
  db.query('INSERT INTO imovel (titulo, tipo, valor, cpf) VALUES (?, ?, ?, ?)', [titulo, tipo, valor, cpf]);
  res.send('Imóvel cadastrado');
});

// RELACIONAMENTO
app.get('/pessoas/:cpf/imoveis', (req, res) => {
  db.query('SELECT * FROM imovel WHERE cpf=?', [req.params.cpf], (err, result) => res.json(result));
});

app.listen(3000, () => console.log('Servidor rodando na porta 3000'));

