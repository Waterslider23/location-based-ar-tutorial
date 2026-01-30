const express = require('express');
const path = require('path');
const https = require('node:https');
const fs = require('node:fs');

const app = express();

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.use(express.static('public'));

const options = {
  key: fs.readFileSync(path.join(__dirname, 'key', 'server.key')),
  cert: fs.readFileSync(path.join(__dirname, 'key', 'server.crt')),
};

const PORT = process.env.PORT || 8000;
//Start server on localhost:8000 on https
https.createServer(options, app).listen(PORT, () => {
  console.log("HTTPS server running at https://localhost:8000");
});