const db = require('./db');

const initPharmacy = async () => {
    try {
        const connection = await db.getConnection();
        console.log('Connected to database...');

        // 1. Create Medicines Table
        console.log('Creating/Checking medicines table...');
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

        // 2. Insert Sample Medicines
        const [mCount] = await connection.query('SELECT COUNT(*) as count FROM medicines');
        if (mCount[0].count === 0) {
            console.log('Seeding medicines...');
            await connection.query(`
                INSERT INTO medicines (name, description, price, stock, expiry_date) VALUES
                ('Paracetamol', 'Pain reliever and fever reducer', 5.00, 500, '2026-01-01'),
                ('Amoxicillin', 'Antibiotic used to treat bacterial infections', 12.50, 200, '2025-12-15'),
                ('Ibuprofen', 'Nonsteroidal anti-inflammatory drug', 8.00, 350, '2026-05-20'),
                ('Ciprofloxacin', 'Antibiotic', 15.00, 100, '2025-11-30'),
                ('Metformin', 'Diabetes medication', 10.00, 300, '2026-03-10')
            `);
        } else {
            console.log('Medicines already exist.');
        }

        // 3. Create Billing Table (if not exists)
        console.log('Creating/Checking billing table...');
        await connection.query(`
            CREATE TABLE IF NOT EXISTS billing (
                bill_id INT AUTO_INCREMENT PRIMARY KEY,
                patient_id INT,
                total_amount DECIMAL(10,2),
                status ENUM('Unpaid','Paid') DEFAULT 'Unpaid',
                issued_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (patient_id) REFERENCES patients(patient_id) ON DELETE CASCADE
            )
        `);

        // 4. Insert Sample Billing Data (if needed)
        // We'll just check if any bills exist
        const [bCount] = await connection.query('SELECT COUNT(*) as count FROM billing');
        if (bCount[0].count === 0) {
            console.log('Seeding billing...');
            // Need some patient IDs
            const [pRows] = await connection.query('SELECT patient_id FROM patients LIMIT 2');
            if (pRows.length > 0) {
                await connection.query(`
                    INSERT INTO billing (patient_id, total_amount, status, issued_at) VALUES 
                    (?, 150.00, 'Paid', NOW()),
                    (?, 50.00, 'Unpaid', NOW())
                `, [pRows[0].patient_id, pRows[0].patient_id]); // Assign both to first patient if only 1 exists, or similar logic
            }
        } else {
            console.log('Billing data already exists.');
        }

        console.log('Pharmacy and Billing initialization completed!');
        connection.release();
        process.exit(0);

    } catch (err) {
        console.error('Initialization failed:', err);
        process.exit(1);
    }
};

initPharmacy();
