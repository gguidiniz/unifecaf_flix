const express = require('express');
require('dotenv').config();
const cors = require('cors');
const app = express();
const filmesRoutes = require('./routes/filmesRoutes');

app.use(express.json());
app.use(cors());

// Routes
app.use('/v1/controle-filmes', filmesRoutes);

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
