# UniFECAF Flix API

API desenvolvida para o projeto de controle de filmes da UniFECAF, utilizando Node.js, Express e Prisma ORM com banco de dados MySQL.

## 📋 Pré-requisitos

- Node.js instalado
- MySQL instalado e rodando

## 🚀 Como Rodar o Projeto

1. **Configuração do Ambiente**

   Copie o arquivo `.env.example` para `.env` e configure suas credenciais:

   ```bash
   # Linux/Mac
   cp .env.example .env
   
   # Windows
   copy .env.example .env
   ```

   Edite o arquivo `.env` com seu usuário e senha do MySQL.

2. **Instalação e Banco de Dados**

   Abra o terminal na pasta do projeto e execute:

   ```bash
   # Instalar dependências
   npm install

   # Gerar o cliente do Prisma
   npx prisma generate

   # Criar o banco de dados e as tabelas
   npx prisma db push

   # Popular o banco com filmes de exemplo
   node prisma/seed.js
   ```

3. **Iniciando a API**

   ```bash
   npm start
   ```
   
   O servidor iniciará em `http://localhost:8080`.

## 📌 Endpoints Disponíveis

### Filmes

- **Listar todos**:  
  `GET /v1/controle-filmes/filme`

- **Filtrar por nome**:  
  `GET /v1/controle-filmes/filtro/filme?nome=Exemplo`

- **Buscar por ID**:  
  `GET /v1/controle-filmes/filme/:id`

## 🛠 Tecnologias

- Node.js
- Express
- Prisma ORM
- MySQL
