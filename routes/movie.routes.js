const express = require('express');
const mongoose = require('mongoose');
const Movie = require('../models/Movie');

const router = express.Router();

// GET: todas las películas
router.get('/movies', async (req, res, next) => {
  try {
    const movies = await Movie.find();
    res.status(200).json(movies);
  } catch (error) {
    next(error);
  }
});

// GET: película por identificador
router.get('/movies/id/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'El identificador no es válido' });
    }
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Película no encontrada' });
    res.status(200).json(movie);
  } catch (error) {
    next(error);
  }
});

// GET: películas por título
router.get('/movies/title/:title', async (req, res, next) => {
  try {
    const movies = await Movie.find({
      title: { $regex: req.params.title, $options: 'i' }
    });
    res.status(200).json(movies);
  } catch (error) {
    next(error);
  }
});

// GET: películas por género
router.get('/movies/genre/:genre', async (req, res, next) => {
  try {
    const movies = await Movie.find({
      genre: { $regex: `^${req.params.genre}$`, $options: 'i' }
    });
    res.status(200).json(movies);
  } catch (error) {
    next(error);
  }
});

// GET: películas estrenadas a partir de 2010
router.get('/movies/year/:year', async (req, res, next) => {
  try {
    const year = Number(req.params.year);
    if (!Number.isInteger(year)) {
      return res.status(400).json({ message: 'El año debe ser un número entero' });
    }
    const movies = await Movie.find({ year: { $gte: year } });
    res.status(200).json(movies);
  } catch (error) {
    next(error);
  }
});

// POST: crear película
router.post('/movies', async (req, res, next) => {
  try {
    const { title, director, year, genre } = req.body;
    if (!title || !director || !genre) {
      return res.status(400).json({
        message: 'Los campos title, director y genre son obligatorios'
      });
    }
    const movie = await Movie.create({ title, director, year, genre });
    res.status(201).json(movie);
  } catch (error) {
    next(error);
  }
});

// PUT: modificar película completa por ID
router.put('/movies/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'El identificador no es válido' });
    }
    const { title, director, year, genre } = req.body;
    if (!title || !director || !genre) {
      return res.status(400).json({
        message: 'Debes enviar title, director y genre'
      });
    }
    const movie = await Movie.findByIdAndUpdate(
      req.params.id,
      { title, director, year, genre },
      { new: true, runValidators: true }
    );
    if (!movie) return res.status(404).json({ message: 'Película no encontrada' });
    res.status(200).json(movie);
  } catch (error) {
    next(error);
  }
});

// DELETE: eliminar película por ID
router.delete('/movies/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'El identificador no es válido' });
    }
    const movie = await Movie.findByIdAndDelete(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Película no encontrada' });
    res.status(200).json({
      message: 'Película eliminada correctamente',
      movie
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;