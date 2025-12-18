const db = require('../db');

exports.getAllDoctors = async (req, res) => {
    try {
        // No join needed anymore, all data is in doctors table
        const [rows] = await db.query('SELECT * FROM doctors');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.createDoctor = async (req, res) => {
    const { full_name, email, phone, specialization, qualification, room_no } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO doctors (full_name, email, phone, specialization, qualification, room_no) VALUES (?, ?, ?, ?, ?, ?)',
            [full_name, email, phone, specialization, qualification, room_no]
        );
        res.status(201).json({ message: 'Doctor created successfully', id: result.insertId });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateDoctor = async (req, res) => {
    const { full_name, email, phone, specialization, qualification, room_no } = req.body;
    const doctorId = req.params.id;

    try {
        const [result] = await db.query(
            'UPDATE doctors SET full_name = ?, email = ?, phone = ?, specialization = ?, qualification = ?, room_no = ? WHERE doctor_id = ?',
            [full_name, email, phone, specialization, qualification, room_no, doctorId]
        );
        if (result.affectedRows === 0) return res.status(404).json({ message: 'Doctor not found' });
        res.json({ message: 'Doctor updated' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.deleteDoctor = async (req, res) => {
    const doctorId = req.params.id;
    try {
        const [result] = await db.query('DELETE FROM doctors WHERE doctor_id = ?', [doctorId]);
        if (result.affectedRows === 0) return res.status(404).json({ message: 'Doctor not found' });
        res.json({ message: 'Doctor deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
