const express = require('express');
const mongoose = require('mongoose');
const Cinema = require('../models/Cinema');

const router = express.Router();

// GET: todos los cines, mostrando también las películas asociadas
router.get('/cinemas', async (req, res, next) => {
  try {
    const cinemas = await Cinema.find().populate('movies');
    res.status(200).json(cinemas);
  } catch (error) {
    next(error);
  }
});

// GET: cine por ID
router.get('/cinemas/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'El identificador no es válido' });
    }
    const cinema = await Cinema.findById(req.params.id).populate('movies');
    if (!cinema) return res.status(404).json({ message: 'Cine no encontrado' });
    res.status(200).json(cinema);
  } catch (error) {
    next(error);
  }
});

// POST: crear cine
router.post('/cinemas', async (req, res, next) => {
  try {
    const { name, city, address, screens, phone, movies } = req.body;
    if (!name || !city || !address || screens === undefined) {
      return res.status(400).json({
        message: 'Los campos name, city, address y screens son obligatorios'
      });
    }
    const cinema = await Cinema.create({
      name, city, address, screens, phone, movies
    });
    res.status(201).json(cinema);
  } catch (error) {
    next(error);
  }
});

module.exports = router;