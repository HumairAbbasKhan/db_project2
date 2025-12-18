const db = require('../db');

exports.getMedicalRecords = async (req, res) => {
    try {
        const query = `
            SELECT m.*, p.full_name as patient_name, d.full_name as doctor_name
            FROM medical_records m
            JOIN patients p ON m.patient_id = p.patient_id
            JOIN doctors d ON m.doctor_id = d.doctor_id
            ORDER BY m.record_id DESC
        `;
        const [rows] = await db.query(query);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.createMedicalRecord = async (req, res) => {
    const { patient_id, doctor_id, diagnosis, treatment } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO medical_records (patient_id, doctor_id, diagnosis, treatment) VALUES (?, ?, ?, ?)',
            [patient_id, doctor_id, diagnosis, treatment]
        );

        // Fetch full details
        const query = `
            SELECT m.*, p.full_name as patient_name, d.full_name as doctor_name
            FROM medical_records m
            JOIN patients p ON m.patient_id = p.patient_id
            JOIN doctors d ON m.doctor_id = d.doctor_id
            WHERE m.record_id = ?
        `;
        const [newRec] = await db.query(query, [result.insertId]);
        res.status(201).json(newRec[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateMedicalRecord = async (req, res) => {
    const { id } = req.params;
    const { patient_id, doctor_id, diagnosis, treatment } = req.body;
    try {
        await db.query(
            'UPDATE medical_records SET patient_id = ?, doctor_id = ?, diagnosis = ?, treatment = ? WHERE record_id = ?',
            [patient_id, doctor_id, diagnosis, treatment, id]
        );
        res.json({ message: 'Medical record updated successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteMedicalRecord = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM medical_records WHERE record_id = ?', [id]);
        res.json({ message: 'Medical record deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
