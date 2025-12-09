require('dotenv').config();
const mongoose = require('mongoose');
const Producto = require('./models/Producto');

// ======= LISTA DE PRODUCTOS =======
// Se agregó el campo "descripcion" para cumplir con el modelo
const productos = [
    {
        nombre: 'Cera para barba y cabello',
        precio: 35000,
        imagen: 'producto-img-1',
        descripcion: 'Cera con fijación fuerte para moldear y dar brillo natural.'
    },
    {
        nombre: 'Acondicionador para barba y cabello',
        precio: 28000,
        imagen: 'producto-img-2',
        descripcion: 'Hidrata y suaviza el vello facial y el cabello.'
    },
    {
        nombre: 'Aceite para el cuidado de la barba',
        precio: 25000,
        imagen: 'producto-img-3',
        descripcion: 'Aceite nutritivo que fortalece y da suavidad a la barba.'
    },
    {
        nombre: 'Barbera clásica acero inoxidable',
        precio: 20000,
        imagen: 'producto-img-4',
        descripcion: 'Barbera profesional para cortes precisos y afeitados clásicos.'
    },
    {
        nombre: 'Cera para barba y cabello en polvo',
        precio: 40000,
        imagen: 'producto-img-5',
        descripcion: 'Cera en polvo que da volumen sin residuos grasos.'
    },
    {
        nombre: 'Brocha negra',
        precio: 12000,
        imagen: 'producto-img-6',
        descripcion: 'Brocha de cerdas suaves para una aplicación uniforme.'
    }
];

// ======= FUNCIÓN PARA POBLAR LA BASE DE DATOS =======
async function poblarDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Conectado a MongoDB');
        
        // Eliminar productos existentes antes de insertar nuevos
        await Producto.deleteMany({});
        console.log('🗑️ Productos anteriores eliminados');
        
        // Insertar los nuevos productos
        await Producto.insertMany(productos);
        console.log('✅ Productos insertados correctamente');
        
        process.exit();
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

poblarDB();
