const db = require('../db');

exports.getMedicines = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM medicines ORDER BY created_at DESC');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.createMedicine = async (req, res) => {
    const { name, description, price, stock, expiry_date } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO medicines (name, description, price, stock, expiry_date) VALUES (?, ?, ?, ?, ?)',
            [name, description, price, stock, expiry_date]
        );
        const [newMed] = await db.query('SELECT * FROM medicines WHERE medicine_id = ?', [result.insertId]);
        res.status(201).json(newMed[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateMedicine = async (req, res) => {
    const { id } = req.params;
    const { name, description, price, stock, expiry_date } = req.body;
    try {
        await db.query(
            'UPDATE medicines SET name = ?, description = ?, price = ?, stock = ?, expiry_date = ? WHERE medicine_id = ?',
            [name, description, price, stock, expiry_date, id]
        );
        res.json({ message: 'Medicine updated successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteMedicine = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM medicines WHERE medicine_id = ?', [id]);
        res.json({ message: 'Medicine deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
