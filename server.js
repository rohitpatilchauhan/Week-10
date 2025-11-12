const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (_req, res) => {
  res.send('Hello, Dockerized Node.js App- From Rohit!');
});

app.listen(PORT, () => {
  console.log(`App running on http://localhost:${PORT}`);
});
