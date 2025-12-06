const express = require('express');
const { Client } = require('pg');
const app = express();
const port = 5000;

const client = new Client({
  connectionString: process.env.DATABASE_URL
});

client.connect()
  .then(() => console.log("Connected to Postgres"))
  .catch(err => console.error("Postgres connection error", err));

app.get('/api', async (req, res) => {
  try {
    const result = await client.query('SELECT NOW()');
    res.json({ time: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(port, () => console.log());
