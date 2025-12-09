// ===============================
// backend/server.js
// ===============================

// Cargar variables de entorno
require('dotenv').config();

// Importar dependencias
const express = require('express');
const cors = require('cors');
const conectarDB = require('./config/db');
const Producto = require('./models/Producto');
const Pedido = require('./models/Pedido');

// Crear aplicación Express
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Conectar a MongoDB
conectarDB();

// ===========================
// RUTAS
// ===========================

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('Servidor funcionando correctamente ✅');
});

// === RUTAS DE PRODUCTOS ===

// Obtener todos los productos
app.get('/api/productos', async (req, res) => {
  try {
    const productos = await Producto.find();
    res.json(productos);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener productos', error });
  }
});

// Crear un nuevo producto
app.post('/api/productos', async (req, res) => {
  try {
    const nuevoProducto = new Producto(req.body);
    await nuevoProducto.save();
    res.status(201).json(nuevoProducto);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear producto', error });
  }
});

// === RUTAS DE PEDIDOS ===

// Crear un nuevo pedido
app.post('/api/pedidos', async (req, res) => {
  try {
    const { productos, total } = req.body;

    // Validar que haya productos
    if (!productos || productos.length === 0) {
      return res.status(400).json({ mensaje: 'No se enviaron productos válidos' });
    }

    // Asegurar que cada producto tenga cantidad (por defecto 1)
    const productosProcesados = productos.map(p => ({
      nombre: p.nombre,
      precio: p.precio,
      cantidad: p.cantidad && p.cantidad > 0 ? p.cantidad : 1
    }));

    // Crear y guardar pedido
    const nuevoPedido = new Pedido({
      productos: productosProcesados,
      total
    });

    await nuevoPedido.save();

    res.status(201).json({
      mensaje: 'Pedido creado exitosamente',
      pedido: nuevoPedido
    });
  } catch (error) {
    console.error(' Error al crear pedido:', error);
    res.status(500).json({
      mensaje: 'Error al crear pedido',
      error: error.message
    });
  }
});

// Obtener todos los pedidos
app.get('/api/pedidos', async (req, res) => {
  try {
    const pedidos = await Pedido.find().sort({ fecha: -1 });
    res.json(pedidos);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener pedidos', error });
  }
});

// Obtener un pedido por ID
app.get('/api/pedidos/:id', async (req, res) => {
  try {
    const pedido = await Pedido.findById(req.params.id);
    if (!pedido) {
      return res.status(404).json({ mensaje: 'Pedido no encontrado' });
    }
    res.json(pedido);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener pedido', error });
  }
});

// Iniciar servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en el puerto ${PORT}`);
});

