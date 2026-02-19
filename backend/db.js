const mysql = require('mysql2');


const db = mysql.createConnection({
host: 'localhost',
user: 'root',
password: '@Doctor22',
database: 'acebott_weather'
});


module.exports = db;