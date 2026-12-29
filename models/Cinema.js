const mongoose = require('mongoose');

const cinemaSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    screens: { type: Number, required: true, min: 1 },
    phone: { type: String, trim: true },
    movies: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Movie' }]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Cinema', cinemaSchema);