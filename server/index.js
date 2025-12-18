const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const morgan = require('morgan');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/patients', require('./routes/patientRoutes'));
app.use('/api/doctors', require('./routes/doctorRoutes'));
app.use('/api/appointments', require('./routes/appointmentRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));
app.use('/api/medical_records', require('./routes/medicalRecordRoutes'));
app.use('/api/billing', require('./routes/billingRoutes'));

// Basic generic routes for other tables (quick implementation for completeness)
const db = require('./db');
const createGenericRouter = (tableName) => {
    const router = express.Router();
    router.get('/', async (req, res) => {
        try {
            const [rows] = await db.query(`SELECT * FROM ${tableName}`);
            res.json(rows);
        } catch (e) { res.status(500).json({ error: e.message }); }
    });
    return router;
};

app.use('/api/rooms', createGenericRouter('rooms'));
app.use('/api/lab_tests', createGenericRouter('lab_tests'));
// Add other generic routes as needed

app.get('/', (req, res) => {
    res.send('HMS API is running');
});

const PORT = process.env.PORT || 5000;

// Test DB Connection before starting server
db.query('SELECT 1')
    .then(() => {
        console.log('MySQL Database connected successfully');
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch(err => {
        console.error('Database connection failed:', err.message);
        process.exit(1);
    });
