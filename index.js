require('dotenv').config();

const express = require('express');
const { connect } = require('./utils/db');
const movieRoutes = require('./routes/movie.routes');
const cinemaRoutes = require('./routes/cinema.routes');
const { notFound, errorHandler } = require('./middleware/error.middleware');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'API de Movies y Cinemas funcionando',
    endpoints: {
      movies: '/api/movies',
      cinemas: '/api/cinemas'
    }
  });
});

app.use('/api', movieRoutes);
app.use('/api', cinemaRoutes);

app.use(notFound);
app.use(errorHandler);

const startServer = async () => {
  try {
    await connect();
    app.listen(PORT, () => {
      console.log(`Servidor iniciado en http://localhost:${27017}`);
    });
  } catch (error) {
    console.error('No se pudo iniciar el servidor:', error.message);
    process.exit(1);
  }
};

if (require.main === module) {
  startServer();
}

module.exports = app;