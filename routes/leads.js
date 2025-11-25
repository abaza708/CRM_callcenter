const express = require('express');
const db = require('../config/db');
const { requireAuth } = require('../middleware/auth');
const { requireFields } = require('../middleware/validation');

const router = express.Router();

router.get('/', requireAuth, (req, res) => {
  const { stage } = req.query;
  const query = stage ? 'SELECT * FROM leads WHERE stage = ?' : 'SELECT * FROM leads';
  const params = stage ? [stage] : [];
  db.all(query, params, (err, rows) => {
    if (err) return res.status(500).json({ error: 'Failed to load leads' });
    return res.json(rows);
  });
});

router.post('/', requireAuth, requireFields(['lead_name', 'phone_number']), (req, res) => {
  const { lead_name, phone_number, manager, chat_id, geo, stage, individual_request, call_source, payment_amount, payment_status, created_by, assigned_to } = req.body;
  db.run(
    `INSERT INTO leads (lead_name, phone_number, manager, chat_id, geo, stage, individual_request, call_source, payment_amount, payment_status, created_by, assigned_to) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [lead_name.trim(), phone_number.trim(), manager || null, chat_id || null, geo || null, stage || 'new', individual_request || null, call_source || null, payment_amount || null, payment_status || 'pending', created_by || req.user?.id || null, assigned_to || null],
    function(err) {
      if (err) return res.status(500).json({ error: 'Unable to create lead' });
      return res.status(201).json({ id: this.lastID });
    }
  );
});

router.put('/:id', requireAuth, (req, res) => {
  const { id } = req.params;
  const { lead_name, phone_number, manager, chat_id, geo, stage, individual_request, call_source, payment_amount, payment_status, assigned_to } = req.body;
  db.run(
    `UPDATE leads SET
      lead_name = COALESCE(?, lead_name),
      phone_number = COALESCE(?, phone_number),
      manager = COALESCE(?, manager),
      chat_id = COALESCE(?, chat_id),
      geo = COALESCE(?, geo),
      stage = COALESCE(?, stage),
      individual_request = COALESCE(?, individual_request),
      call_source = COALESCE(?, call_source),
      payment_amount = COALESCE(?, payment_amount),
      payment_status = COALESCE(?, payment_status),
      assigned_to = COALESCE(?, assigned_to)
    WHERE id = ?`,
    [lead_name, phone_number, manager, chat_id, geo, stage, individual_request, call_source, payment_amount, payment_status, assigned_to, id],
    function(err) {
      if (err) return res.status(500).json({ error: 'Unable to update lead' });
      if (this.changes === 0) return res.status(404).json({ error: 'Lead not found' });
      return res.json({ updated: true });
    }
  );
});

router.delete('/:id', requireAuth, (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM leads WHERE id = ?', [id], function(err) {
    if (err) return res.status(500).json({ error: 'Unable to delete lead' });
    if (this.changes === 0) return res.status(404).json({ error: 'Lead not found' });
    return res.json({ deleted: true });
  });
});

module.exports = router;
