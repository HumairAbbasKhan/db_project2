const db = require('../db');

exports.getDashboardStats = async (req, res) => {
    console.log('Dashboard stats requested');
    try {
        const connection = await db.getConnection();

        // 1. Counts
        const [patRes] = await connection.query('SELECT COUNT(*) as count FROM patients');
        const [docRes] = await connection.query('SELECT COUNT(*) as count FROM doctors');
        const [apptRes] = await connection.query('SELECT COUNT(*) as count FROM appointments');

        // 2. Earnings (Sum of Paid Bills)
        const [earningsRes] = await connection.query("SELECT SUM(total_amount) as total FROM billing WHERE status = 'Paid'");

        // 3. Chart Data: Appointments per day (Last 7 days)
        const [chartRes] = await connection.query(`
      SELECT DATE_FORMAT(appointment_date, '%a') as name, COUNT(*) as appointments 
      FROM appointments 
      WHERE appointment_date >= DATE(NOW()) - INTERVAL 7 DAY
      GROUP BY DATE(appointment_date), DATE_FORMAT(appointment_date, '%a')
      ORDER BY DATE(appointment_date) ASC
    `);

        // 4. Patients Trend (Using appointment data for now as proxy since created_at missing in patients)
        // Or we can return empty if handled by frontend
        const patChartRes = [];

        connection.release();

        const data = {
            patients: patRes[0].count,
            doctors: docRes[0].count,
            appointments: apptRes[0].count,
            earnings: earningsRes[0].total || 0,
            appointmentTrends: chartRes,
            patientTrends: patChartRes
        };

        res.json(data);

    } catch (err) {
        console.error('Dashboard Error:', err);
        res.status(500).json({ message: err.message });
    }
};
