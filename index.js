const pool = require('./src/config/db'); //importante para conectar base de datos

const express = require('express');
const cors    = require('cors');
require('dotenv').config();

const authRoutes = require('./src/routes/auth.routes');

const app  = express();
const PORT = process.env.PORT || 3000;

// Middlewares globales
app.use(cors());           // Permite peticiones desde React
app.use(express.json());   // Permite leer JSON en el body de las peticiones

// Rutas
app.use('/api/auth', authRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ message: '🚀 Servidor funcionando correctamente' });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});