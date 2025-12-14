const filmesModel = require('../models/filmesModel');

const getAllFilmes = async (request, response) => {
    try {
        const filmes = await filmesModel.getAllFilmes();
        if (filmes) {
            return response.status(200).json(filmes);
        } else {
            return response.status(404).json({ message: 'Nenhum filme encontrado' });
        }
    } catch (error) {
        return response.status(500).json({ message: 'Erro interno no servidor' });
    }
};

const getFilmesByFilter = async (request, response) => {
    const nome = request.query.nome;
    if (!nome) {
        return response.status(400).json({ message: 'Parâmetro de busca inválido' });
    }

    try {
        const filmes = await filmesModel.getFilmesByFilter(nome);
        if (filmes && filmes.length > 0) {
            return response.status(200).json(filmes);
        } else {
            return response.status(404).json({ message: 'Nenhum filme encontrado com este critério' });
        }
    } catch (error) {
        return response.status(500).json({ message: 'Erro interno no servidor' });
    }
};

const getFilmeById = async (request, response) => {
    const id = request.params.id;
    try {
        const filme = await filmesModel.getFilmeById(id);
        if (filme) {
            return response.status(200).json(filme);
        } else {
            return response.status(404).json({ message: 'Filme não encontrado' });
        }
    } catch (error) {
        return response.status(500).json({ message: 'Erro interno no servidor' });
    }
};

module.exports = {
    getAllFilmes,
    getFilmeById,
    getFilmesByFilter
};
