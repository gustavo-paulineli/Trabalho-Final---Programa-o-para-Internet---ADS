CREATE DATABASE imobiliaria;
USE imobiliaria;

CREATE TABLE pessoa (
 cpf VARCHAR(11) PRIMARY KEY,
 nome VARCHAR(100),
 telefone VARCHAR(20),
 email VARCHAR(100)
);

CREATE TABLE imovel (
 id INT AUTO_INCREMENT PRIMARY KEY,
 titulo VARCHAR(100),
 tipo VARCHAR(50),
 valor DECIMAL(10,2),
 cpf VARCHAR(11),
 FOREIGN KEY (cpf) REFERENCES pessoa(cpf)
);
