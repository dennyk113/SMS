
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 4000;

// --- In-memory demo data (replace with DB)
const schools = [];
const students = [];

// Health
app.get('/api/health', (req, res) => res.json({ ok: true, ts: new Date().toISOString() }));

// Onboard a school
app.post('/api/schools', (req, res) => {
  const { name, adminEmail } = req.body;
  if (!name || !adminEmail) return res.status(400).json({ error: 'name and adminEmail required' });
  const school = { id: uuidv4(), name, adminEmail, createdAt: new Date() };
  schools.push(school);
  res.json({ school });
});

// Create student
app.post('/api/schools/:id/students', (req, res) => {
  const schoolId = req.params.id;
  const { firstName, lastName, dob } = req.body;
  const student = { id: uuidv4(), schoolId, firstName, lastName, dob, createdAt: new Date() };
  students.push(student);
  res.json({ student });
});

// Hubtel webhook placeholder
app.post('/api/hubtel/webhook', (req, res) => {
  // IMPORTANT: verify webhook signatures in production
  console.log('Webhook received:', req.body);
  // process payment -> mark subscription/fees paid
  res.status(200).send('ok');
});

app.listen(PORT, () => console.log(`Backend listening on ${PORT}`));
