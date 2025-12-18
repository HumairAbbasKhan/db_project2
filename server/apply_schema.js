const fs = require('fs');
const path = require('path');
const db = require('./db');
require('dotenv').config();

const applySchema = async () => {
    try {
        console.log('Reading schema...');
        const schemaPath = path.join(__dirname, '../database/schema.sql');
        const schemaSql = fs.readFileSync(schemaPath, 'utf8');

        // Remove comments
        const cleanSql = schemaSql.replace(/--.*$/gm, '');

        // Split by semicolon
        const statements = cleanSql.split(';').filter(stmt => stmt.trim());

        const connection = await db.getConnection();
        console.log('Connected to database. Executing queries...');

        for (const statement of statements) {
            if (statement.trim()) {
                await connection.query(statement);
            }
        }

        console.log('Schema applied successfully.');
        connection.release();
        process.exit(0);

    } catch (err) {
        console.error('Error applying schema:', err);
        process.exit(1);
    }
};

applySchema();
