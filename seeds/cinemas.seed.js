require('dotenv').config();
const mongoose = require('mongoose');
const Cinema = require('../models/Cinema');
const { connect } = require('../utils/db');

const cinemas = [
  {
    name: 'Cine Ejemplo Norte',
    city: 'Barcelona',
    address: 'Avenida de ejemplo, 1',
    screens: 13,
    phone: ''
  },
  {
    name: 'Cine Ejemplo Centro',
    city: 'Barcelona',
    address: 'Calle de ejemplo, 2',
    screens: 8,
    phone: ''
  },
  {
    name: 'Cine Ejemplo Sur',
    city: 'Terrassa',
    address: 'Plaza de ejemplo, 3',
    screens: 12,
    phone: ''
  }
];

const seedCinemas = async () => {
  try {
    await connect();
    await Cinema.deleteMany({});
    await Cinema.insertMany(cinemas);
    console.log('Cines cargados correctamente');
  } catch (error) {
    console.error('Error al cargar los cines:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedCinemas();