// backend/models/Producto.js

 

const mongoose = require('mongoose');

// Definimos el esquema del producto
const productoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true, // Obligatorio
    trim: true      // Limpia espacios
  },
  descripcion: {
    type: String,
    required: false,
    trim: true
  },
  precio: {
    type: Number,
    required: true  // Obligatorio
  },
  imagen: {
    type: String,
    required: false // URL o nombre del archivo
  },
  categoria: {
    type: String,
    required: false
  },
  stock: {
    type: Number,
    default: 0      // Si no se indica, empieza en 0
  },
}, {
  timestamps: true // Guarda automáticamente fecha de creación y actualización
});

// Creamos el modelo con el esquema
const Producto = mongoose.model('Producto', productoSchema);

module.exports = Producto;
