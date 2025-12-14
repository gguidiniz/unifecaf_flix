require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getAllFilmes = async () => {
    try {
        const filmes = await prisma.filme.findMany();
        return filmes;
    } catch (error) {
        console.error(error);
        throw error;
    }
};

const getFilmeById = async (id) => {
    try {
        const filme = await prisma.filme.findUnique({
            where: {
                id: parseInt(id)
            }
        });
        return filme;
    } catch (error) {
        console.error(error);
        throw error;
    }
};

const getFilmesByFilter = async (nome) => {
    try {
        const filmes = await prisma.filme.findMany({
            where: {
                OR: [
                    {
                        nome: {
                            contains: nome
                        }
                    },
                    {
                        sinopse: {
                            contains: nome
                        }
                    }
                ]
            }
        });
        return filmes;
    } catch (error) {
        console.error(error);
        throw error;
    }
};

module.exports = {
    getAllFilmes,
    getFilmeById,
    getFilmesByFilter
};
