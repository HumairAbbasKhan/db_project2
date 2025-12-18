const mysql = require('mysql2');
require('dotenv').config();

const config = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME
};

console.log('Attempting connection with config:', { ...config, password: '****' });

const connection = mysql.createConnection(config);

connection.connect(err => {
    if (err) {
        console.error('CONNECTION FAILED!');
        console.error('Error Code:', err.code);
        console.error('Error Message:', err.message);
        console.error('Full Error:', err);
    } else {
        console.log('CONNECTION SUCCESSFUL!');
        connection.end();
    }
});
