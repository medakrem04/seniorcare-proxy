const express = require('express');
const fetch = require('node-fetch');
const app = express();

app.use(express.json());

app.post('/vitals', async (req, res) => {
  try {
    const response = await fetch(
      'https://duqlioodzxbfqelpmvpa.supabase.co/rest/v1/vitals',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR1cWxpb29kenhiZnFlbHBtdnBhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMxMzk4MDIsImV4cCI6MjA4ODcxNTgwMn0.kRBLmgQJtxo4JYwD7zyVLMfy15RYg81hYOkgp6p8VEA',
          'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR1cWxpb29kenhiZnFlbHBtdnBhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMxMzk4MDIsImV4cCI6MjA4ODcxNTgwMn0.kRBLmgQJtxo4JYwD7zyVLMfy15RYg81hYOkgp6p8VEA',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify(req.body)
      }
    );
    const text = await response.text();
    res.status(response.status).send(text);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => console.log('Proxy running on port 3000'));