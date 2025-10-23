// server.js
const express = require('express');
const mqtt = require('mqtt');

const app = express();
const port = 3000;

// --- MQTT CONFIG ---
const mqttBroker = 'mqtt://broker.ddns.net';
const topic = '201';
const options = {
    username: 'evotsis',
    password: 'eystbots',
    clientId: 'vaios',
    clean: true,
    reconnectPeriod: 2000, // try reconnecting every 2s
};

const client = mqtt.connect(mqttBroker, options);

client.on('connect', () => {
    console.log(`Connected to MQTT broker at ${mqttBroker}`);
});

client.on('error', (err) => {
  console.error('MQTT connection error:', err);
});

app.get('/index', (req, res) => {
    let value;
    const message = req.query.message;
    if (message=="on") {
        value = "1";
    } else if (message=="off") {
        value = "0";
    } else {
        value = "Δεν έχει οριστεί παράμετρος";
    }

    client.publish(topic, value, (err) => {
        if (err) {
            console.error('Publish failed:', err);
            return res.status(500).send('MQTT publish failed');
        }
        res.send(`✅ Message sent to topic "${topic}": ${message}`);
    });
});

app.listen(port, () => {
    console.log(`HTTP server running at http://localhost:${port}`);
});