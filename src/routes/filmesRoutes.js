const express = require('express');
const router = express.Router();
const filmesController = require('../controllers/filmesController');

router.get('/filme', filmesController.getAllFilmes);
router.get('/filme/:id', filmesController.getFilmeById);
router.get('/filtro/filme', filmesController.getFilmesByFilter);

module.exports = router;
