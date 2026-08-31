const express = require('express');
const Movie = require('../models/Movie');

const router = express.Router();

// GET all
router.get('/', async (req, res) => {
  try {
    const movies = await Movie.find();
    return res.status(200).json(movies);
  } catch (err) {
    return res.status(500).json({ error: 'Error getting movies', details: err });
  }
});

// GET by ID
router.get('/id/:id', async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ error: 'Movie not found' });
    return res.status(200).json(movie);
  } catch (err) {
    return res.status(500).json({ error: 'Error getting movie', details: err });
  }
});

// GET by title
router.get('/title/:title', async (req, res) => {
  try {
    const movies = await Movie.find({ title: req.params.title });
    return res.status(200).json(movies);
  } catch (err) {
    return res.status(500).json({ error: 'Error getting movie by title', details: err });
  }
});

// GET by genre
router.get('/genre/:genre', async (req, res) => {
  try {
    const movies = await Movie.find({ genre: req.params.genre });
    return res.status(200).json(movies);
  } catch (err) {
    return res.status(500).json({ error: 'Error getting movie by genre', details: err });
  }
});

// GET by year
router.get('/year/:year', async (req, res) => {
  try {
    const movies = await Movie.find({ year: { $gt: req.params.year } });
    return res.status(200).json(movies);
  } catch (err) {
    return res.status(500).json({ error: 'Error getting movies by year', details: err });
  }
});

// POST (create)
router.post('/', async (req, res) => {
  try {
    const newMovie = new Movie(req.body);
    const savedMovie = await newMovie.save();
    return res.status(201).json(savedMovie);
  } catch (err) {
    return res.status(500).json({ error: 'Error creating movie', details: err });
  }
});

// PUT (update)
router.put('/:id', async (req, res) => {
  try {
    const updatedMovie = await Movie.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedMovie) return res.status(404).json({ error: 'Movie not found' });
    return res.status(200).json(updatedMovie);
  } catch (err) {
    return res.status(500).json({ error: 'Error updating movie', details: err });
  }
});

// DELETE (remove)
router.delete('/:id', async (req, res) => {
  try {
    const deletedMovie = await Movie.findByIdAndDelete(req.params.id);
    if (!deletedMovie) return res.status(404).json({ error: 'Movie not found' });
    return res.status(200).json({ message: 'Movie deleted' });
  } catch (err) {
    return res.status(500).json({ error: 'Error deleting movie', details: err });
  }
});

module.exports = router; 