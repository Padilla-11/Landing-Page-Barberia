// backend/models/Pedido.js
const mongoose = require('mongoose');

const pedidoSchema = new mongoose.Schema({
  productos: [
    {
      nombre: String,
      precio: Number,
      cantidad: Number
    }
  ],
  total: Number,
  fecha: { type: Date, default: Date.now },
  estado: { type: String, default: 'pendiente' }
});

module.exports = mongoose.model('Pedido', pedidoSchema);
