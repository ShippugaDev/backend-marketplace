const express = require('express');
const cors = require('cors');
const categoriesRouter = require('./routes/categories');
const productsRouter = require('./routes/products');
const authRouter = require('./routes/auth');

const app = express();

const allowedOrigins = [
    "http://localhost:3000",
    process.env.FRONTEND_URL
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("No permitido por CORS"));
        }
    },
    credentials: true
}));

app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/api/categories', categoriesRouter);
app.use('/api/products', productsRouter);

app.get('/', (req, res) => {
    res.json({
        message: 'API E-commerce funcionando'
    });
});

app.use((req, res) => {
    res.status(404).json({
        error: 'Ruta no encontrada'
    });
});

module.exports = app;