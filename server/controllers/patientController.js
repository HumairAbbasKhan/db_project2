const db = require('../db');

exports.getAllPatients = async (req, res) => {
    try {
        // Direct select, no joins needed
        const [rows] = await db.query('SELECT * FROM patients');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getPatientById = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM patients WHERE patient_id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ message: 'Patient not found' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.createPatient = async (req, res) => {
    const { full_name, date_of_birth, gender, address, phone, emergency_contact, blood_group } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO patients (full_name, date_of_birth, gender, address, phone, emergency_contact, blood_group) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [full_name, date_of_birth, gender, address, phone, emergency_contact, blood_group]
        );
        res.status(201).json({ id: result.insertId, message: 'Patient created' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updatePatient = async (req, res) => {
    const { full_name, phone, address, emergency_contact, blood_group } = req.body;
    try {
        await db.query(
            'UPDATE patients SET full_name = ?, phone = ?, address = ?, emergency_contact = ?, blood_group = ? WHERE patient_id = ?',
            [full_name, phone, address, emergency_contact, blood_group, req.params.id]
        );
        res.json({ message: 'Patient updated' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.deletePatient = async (req, res) => {
    try {
        const [result] = await db.query('DELETE FROM patients WHERE patient_id = ?', [req.params.id]);
        if (result.affectedRows === 0) return res.status(404).json({ message: 'Patient not found' });
        res.json({ message: 'Patient deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
