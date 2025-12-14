CREATE DATABASE IF NOT EXISTS unifecaf_flix;

USE unifecaf_flix;

CREATE TABLE IF NOT EXISTS tbl_filme (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(191) NOT NULL,
    sinopse TEXT NOT NULL,
    duracao INT,
    data_lancamento DATETIME(3) NOT NULL,
    data_relancamento DATETIME(3),
    foto_capa VARCHAR(191),
    valor_unitario DECIMAL(10, 2)
);
