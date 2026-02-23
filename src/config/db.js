const {Pool} = require('pg');
require('dotenv').config();

const pool = new Pool({
    host: process.env.DB_HOST, 
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
});
// Probamos la conexion al arrancar

pool.connect((err)=>{
    if(err) {
        console.error('Error conectando a postgresSQL', err.message);

    }else{
        console.log('Conectado a postfresSQL correctamente')
    }
});

module.exports = pool;