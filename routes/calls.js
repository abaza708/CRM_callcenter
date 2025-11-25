const express = require('express');
const db = require('../config/db');
const { requireAuth } = require('../middleware/auth');
const { requireFields } = require('../middleware/validation');

const router = express.Router();

router.get('/', requireAuth, (req, res) => {
  const { lead_id } = req.query;
  const query = lead_id ? 'SELECT * FROM call_attempts WHERE lead_id = ?' : 'SELECT * FROM call_attempts';
  const params = lead_id ? [lead_id] : [];
  db.all(query, params, (err, rows) => {
    if (err) return res.status(500).json({ error: 'Failed to load call attempts' });
    return res.json(rows);
  });
});

router.post('/', requireAuth, requireFields(['lead_id', 'attempt_number', 'call_result']), (req, res) => {
  const { lead_id, attempt_number, call_result, notes, duration } = req.body;
  const operator_id = req.user?.id || null;
  db.run(
    `INSERT INTO call_attempts (lead_id, operator_id, attempt_number, call_result, notes, duration) VALUES (?, ?, ?, ?, ?, ?)`,
    [lead_id, operator_id, attempt_number, call_result.trim(), notes || null, duration || null],
    function(err) {
      if (err) return res.status(500).json({ error: 'Unable to log call attempt' });
      return res.status(201).json({ id: this.lastID });
    }
  );
});

router.put('/:id', requireAuth, (req, res) => {
  const { id } = req.params;
  const { call_result, notes, duration } = req.body;
  db.run(
    `UPDATE call_attempts SET call_result = COALESCE(?, call_result), notes = COALESCE(?, notes), duration = COALESCE(?, duration) WHERE id = ?`,
    [call_result, notes, duration, id],
    function(err) {
      if (err) return res.status(500).json({ error: 'Unable to update call attempt' });
      if (this.changes === 0) return res.status(404).json({ error: 'Call attempt not found' });
      return res.json({ updated: true });
    }
  );
});

module.exports = router;
