//parse DB_URL
require('dotenv').config(); //load env
const mysql2 = require('mysql2/promise');

const dbURL = process.env.DATABASE_URL;
if(!dbURL) {
    throw new Error("DATABASE_URL belum di set di .env");   
} 
const url = new URL(dbURL);

const pool = mysql2.createPool({
    host : url.hostname,
    user : url.username,
    password : url.password,
    database : url.pathname.replace(/^\//,''), // path tanpa loading slash
    port : url.port ? Number(url.port) : 3306,
    waitForConnections : true,
    connectionLimit : 10,
    queueLimit : 0,
    dateStrings: true
});

module.exports = pool;