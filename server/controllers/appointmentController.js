const db = require('../db');

exports.getAppointments = async (req, res) => {
    try {
        // Joins are simpler now, directly to patients and doctors tables
        const [rows] = await db.query(`
      SELECT a.*, 
             p.full_name as patient_name,
             p.phone as patient_phone,
             d.full_name as doctor_name,
             d.specialization
      FROM appointments a
      JOIN patients p ON a.patient_id = p.patient_id
      JOIN doctors d ON a.doctor_id = d.doctor_id
    `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.createAppointment = async (req, res) => {
    const { patient_id, doctor_id, appointment_date, status, notes } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO appointments (patient_id, doctor_id, appointment_date, status, notes) VALUES (?, ?, ?, ?, ?)',
            [patient_id, doctor_id, appointment_date, status || 'Scheduled', notes]
        );
        res.status(201).json({ message: 'Appointment Scheduled' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateAppointment = async (req, res) => {
    const { appointment_date, status, notes } = req.body;
    try {
        await db.query(
            'UPDATE appointments SET appointment_date = ?, status = ?, notes = ? WHERE appointment_id = ?',
            [appointment_date, status, notes, req.params.id]
        );
        res.json({ message: 'Appointment updated' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.deleteAppointment = async (req, res) => {
    try {
        await db.query('DELETE FROM appointments WHERE appointment_id = ?', [req.params.id]);
        res.json({ message: 'Appointment deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
