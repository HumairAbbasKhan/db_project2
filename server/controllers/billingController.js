const db = require('../db');

exports.getBills = async (req, res) => {
    try {
        const query = `
            SELECT b.*, p.full_name as patient_name 
            FROM billing b 
            LEFT JOIN patients p ON b.patient_id = p.patient_id 
            ORDER BY b.bill_date DESC
        `;
        const [rows] = await db.query(query);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.createBill = async (req, res) => {
    const { patient_id, total_amount, status } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO billing (patient_id, total_amount, status) VALUES (?, ?, ?)',
            [patient_id, total_amount, status || 'Unpaid']
        );
        const [newBill] = await db.query('SELECT * FROM billing WHERE bill_id = ?', [result.insertId]);
        res.status(201).json(newBill[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateBill = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    try {
        await db.query('UPDATE billing SET status = ? WHERE bill_id = ?', [status, id]);
        res.json({ message: 'Bill updated successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteBill = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM billing WHERE bill_id = ?', [id]);
        res.json({ message: 'Bill deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
