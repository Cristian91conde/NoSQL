const express = require('express');
const { connect } = require('./utils/db');
const movieRoutes = require('./routes/movie.routes');

const PORT = 3000;
const server = express();

server.use(express.json()); // Necesario para POST y PUT

const startServer = async () => {
  try {
    await connect();
    console.log('Connected with db successfully');

    // Montamos las rutas
    server.use('/movies', movieRoutes);

    server.listen(PORT, () => {
      console.log(`Server running in http://localhost:${PORT}`);
    });
  } catch (err) {
    console.log('Error starting server:', err);
  }
};

startServer();