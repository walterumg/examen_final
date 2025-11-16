require('dotenv').config();

const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Endpoint de prueba
app.get('/', (req, res) => {
  res.json({ message: 'API Transportista funcionando' });
});

// Registrar Conductor (POST)
// Body JSON:
// {
//   "nombre": "Juan",
//   "apellido": "Perez",
//   "licencia": "ABC123",
//   "telefono": "555-1234"
// }
app.post('/conductores', async (req, res) => {
  try {
    const { nombre, apellido, licencia, telefono } = req.body;

    if (!nombre || !apellido || !licencia || !telefono) {
      return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }

    const query = `
      INSERT INTO conductores (nombre, apellido, licencia, telefono, fecha_registro)
      VALUES ($1, $2, $3, $4, CURRENT_DATE)
      RETURNING *;
    `;

    const values = [nombre, apellido, licencia, telefono];
    const result = await pool.query(query, values);

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error al registrar conductor:', error);
    if (error.code === '23505') {
      // Violación de restricción UNIQUE (licencia)
      return res.status(409).json({ error: 'La licencia ya está registrada' });
    }
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Consulta Conductor (GET)
// /conductores/:licencia
app.get('/conductores/:licencia', async (req, res) => {
  try {
    const { licencia } = req.params;

    const query = 'SELECT * FROM conductores WHERE licencia = $1;';
    const result = await pool.query(query, [licencia]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Conductor no encontrado' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error al consultar conductor:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Enlista Conductores (GET)
// /conductores
app.get('/conductores', async (req, res) => {
  try {
    const query = 'SELECT * FROM conductores ORDER BY id;';
    const result = await pool.query(query);

    res.json(result.rows);
  } catch (error) {
    console.error('Error al listar conductores:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});