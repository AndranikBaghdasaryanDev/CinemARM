const express = require('express');
const cors = require('cors');
const corsOptions = require('./config/cors'); // Ներմուծում ենք քո նոր ստեղծած cors.js-ը
const authRoutes = require('./routes/auth.routes');
const adminRoutes = require('./routes/admin.routes');
const { protect } = require('./middlewares/auth.middleware');

const app = express();

app.use(cors(corsOptions)); 

app.use(express.json());

app.use('/auth', authRoutes);
// app.use('/user', protect, userRoutes);
app.use('/admin', adminRoutes);

module.exports = app;