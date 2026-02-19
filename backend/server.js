const express = require('express');
const cors = require('cors');
const db = require('./db');


const app = express();
app.use(cors());
app.use(express.json());


// ESP32 sends data here
app.post('/weather', (req, res) => {
const { temperature, humidity, pressure, wind, rain, light } = req.body;


const sql = `INSERT INTO readings
(temperature, humidity, pressure, wind, rain, light)
VALUES (?, ?, ?, ?, ?, ?)`;


db.query(sql, [temperature, humidity, pressure, wind, rain, light], err => {
if (err) return res.status(500).send(err);
res.send({ message: 'Data stored' });
});
});


// Frontend reads latest data
app.get('/weather/latest', (req, res) => {
db.query('SELECT * FROM readings ORDER BY created_at DESC LIMIT 1', (err, rows) => {
if (err) return res.status(500).send(err);
res.json(rows[0]);
});
});


app.listen(3000, () => console.log('Backend running on port 3000'));