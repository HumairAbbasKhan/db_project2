const db = require('./db');

const seedData = async () => {
    try {
        const connection = await db.getConnection();
        console.log('Connected to database...');

        // Check if data exists
        const [dCount] = await connection.query('SELECT COUNT(*) as count FROM doctors');
        if (dCount[0].count > 0) {
            console.log('Data already exists. Skipping seed.');
            connection.release();
            process.exit(0);
        }

        console.log('Seeding data...');
        await connection.beginTransaction();

        // 1. Doctors
        await connection.query(`
      INSERT INTO doctors (full_name, email, specialization, qualification, phone, room_no) VALUES
      ('Dr. Ali Khan', 'ali.khan@hms.com', 'Cardiologist', 'MBBS, FCPS', '03001234567', 'Room-101'),
      ('Dr. Sarah Smith', 'sarah@hms.com', 'Pediatrician', 'MBBS, MD', '03007654321', 'Room-102'),
      ('Dr. John Doe', 'john@hms.com', 'Neurologist', 'MBBS, PhD', '03001111111', 'Room-103')
    `);

        // 2. Patients
        await connection.query(`
      INSERT INTO patients (full_name, date_of_birth, gender, address, phone, emergency_contact, blood_group) VALUES
      ('Ahmed Ali', '1998-05-11', 'Male', 'Lahore', '03211234567', '03000000000', 'A+'),
      ('Sara Khan', '2002-10-23', 'Female', 'Karachi', '03331112223', '03001111111', 'O-'),
      ('Mike Ross', '1990-01-01', 'Male', 'New York', '03002222222', '03003333333', 'B+')
    `);

        // 3. Appointments
        // Get IDs to be safe, or assume 1,2,3 if auto_increment was reset. 
        // For simplicity in this demo script, we assume auto_increment starts at 1 or we fetch.
        const [pRows] = await connection.query('SELECT patient_id FROM patients LIMIT 3');
        const [dRows] = await connection.query('SELECT doctor_id FROM doctors LIMIT 3');

        if (pRows.length > 0 && dRows.length > 0) {
            await connection.query(`
         INSERT INTO appointments (patient_id, doctor_id, appointment_date, status, notes) VALUES
         (?, ?, DATE_ADD(NOW(), INTERVAL 1 DAY), 'Scheduled', 'Regular checkup'),
         (?, ?, DATE_ADD(NOW(), INTERVAL 2 DAY), 'Scheduled', 'Follow up'),
         (?, ?, DATE_SUB(NOW(), INTERVAL 1 DAY), 'Completed', 'Consultation')
       `, [pRows[0].patient_id, dRows[0].doctor_id, pRows[1].patient_id, dRows[1].doctor_id, pRows[0].patient_id, dRows[1].doctor_id]);
        }

        // 4. Billing (For Earnings chart)
        if (pRows.length > 0) {
            await connection.query(`
            INSERT INTO billing (patient_id, total_amount, status, issued_at) VALUES 
            (?, 1500.00, 'Paid', NOW()),
            (?, 2500.00, 'Paid', NOW()),
            (?, 500.00, 'Unpaid', NOW())
        `, [pRows[0].patient_id, pRows[1].patient_id, pRows[0].patient_id]);
        }

        // 5. Medicines
        await connection.query(`
            CREATE TABLE IF NOT EXISTS medicines (
                medicine_id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(100) NOT NULL,
                description TEXT,
                price DECIMAL(10,2) NOT NULL,
                stock INT DEFAULT 0,
                expiry_date DATE,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // Check if medicines exist
        const [mCount] = await connection.query('SELECT COUNT(*) as count FROM medicines');
        if (mCount[0].count === 0) {
            await connection.query(`
                INSERT INTO medicines (name, description, price, stock, expiry_date) VALUES
                ('Paracetamol', 'Pain reliever and fever reducer', 5.00, 500, '2026-01-01'),
                ('Amoxicillin', 'Antibiotic used to treat bacterial infections', 12.50, 200, '2025-12-15'),
                ('Ibuprofen', 'Nonsteroidal anti-inflammatory drug', 8.00, 350, '2026-05-20')
            `);
        }

        await connection.commit();
        console.log('Seeding completed successfully!');
        connection.release();
        process.exit(0);
    } catch (err) {
        console.error('Seeding failed:', err);
        process.exit(1);
    }
};

seedData();
