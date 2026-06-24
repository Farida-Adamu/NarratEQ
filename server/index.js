const express = require('express');
const cors = require('cors');
const { findTopic } = require('./data/curatedDataset');
const { reports } = require('./data/reports');

const app = express();
app.use(cors());
app.use(express.json());

// In-memory store for brief requests. Replace with a real datastore/CRM
// integration in production.
const briefRequests = [];

app.post('/api/search', (req, res) => {
  const { query } = req.body || {};
  if (!query || !query.trim()) {
    return res.status(400).json({ error: 'query is required' });
  }
  const topic = findTopic(query);
  res.json({
    query: query.trim(),
    answer: [topic.answer, topic.answerParagraph2],
    relatedPoints: topic.relatedPoints,
  });
});

app.get('/api/reports', (_req, res) => {
  res.json({
    reports: reports.map(({ id, tag, tagColor, title, desc, meta }) => ({
      id,
      tag,
      tagColor,
      title,
      desc,
      meta,
    })),
  });
});

app.get('/api/reports/:id', (req, res) => {
  const report = reports.find((r) => r.id === req.params.id);
  if (!report) return res.status(404).json({ error: 'not found' });
  res.json(report);
});

app.post('/api/brief-requests', (req, res) => {
  const { name, org, role, working, deadline } = req.body || {};
  const missing = ['name', 'org', 'role', 'working'].filter((k) => !req.body || !String(req.body[k] || '').trim());
  if (missing.length) {
    return res.status(400).json({ error: 'missing required fields', fields: missing });
  }
  const record = {
    id: briefRequests.length + 1,
    name: name.trim(),
    org: org.trim(),
    role: role.trim(),
    working: working.trim(),
    deadline: deadline || null,
    receivedAt: new Date().toISOString(),
  };
  briefRequests.push(record);
  // eslint-disable-next-line no-console
  console.log('New brief request received:', record);
  res.status(201).json({ ok: true, id: record.id });
});

const PORT = process.env.PORT || 5174;
app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`NarratEQ API listening on http://localhost:${PORT}`);
});
