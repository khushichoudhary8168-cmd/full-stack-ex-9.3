// Simple Express backend that returns instance id and timestamp
const express = require('express');
const os = require('os');
const app = express();
const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => {
  res.json({
    message: 'Hello from Node backend!',
    host: os.hostname(),
    time: new Date().toISOString()
  });
});

app.get('/health', (req, res) => {
  res.send('OK');
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
