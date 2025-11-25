const express = require('express');
const { supabase, logDbError } = require('../config/db');
const { requireAuth } = require('../middleware/auth');
const { requireFields } = require('../middleware/validation');

const router = express.Router();

router.get('/', requireAuth, async (req, res) => {
  const { lead_id } = req.query;
  let query = supabase.from('call_attempts').select('*').order('created_at', { ascending: false });

  if (lead_id) {
    query = query.eq('lead_id', lead_id);
  }

  const { data, error } = await query;

  if (error) {
    logDbError('list call attempts', error);
    return res.status(500).json({ error: 'Failed to load call attempts' });
  }

  return res.json(data || []);
});

router.post('/', requireAuth, requireFields(['lead_id', 'attempt_number', 'call_result']), async (req, res) => {
  const { lead_id, attempt_number, call_result, notes, duration } = req.body;
  const operator_id = req.user?.id || null;

  const payload = {
    lead_id,
    operator_id,
    attempt_number,
    call_result: call_result.trim(),
    notes: notes || null,
    duration: duration || null
  };

  const { data, error } = await supabase
    .from('call_attempts')
    .insert([payload])
    .select('id')
    .single();

  if (error) {
    logDbError('create call attempt', error);
    return res.status(500).json({ error: 'Unable to log call attempt' });
  }

  return res.status(201).json({ id: data.id });
});

router.put('/:id', requireAuth, async (req, res) => {
  const { id } = req.params;
  const { call_result, notes, duration } = req.body;

  const updates = {
    call_result: call_result ?? undefined,
    notes: notes ?? undefined,
    duration: duration ?? undefined
  };

  const { data, error } = await supabase
    .from('call_attempts')
    .update(updates)
    .eq('id', id)
    .select('id');

  if (error) {
    logDbError('update call attempt', error);
    return res.status(500).json({ error: 'Unable to update call attempt' });
  }

  if (!data || data.length === 0) return res.status(404).json({ error: 'Call attempt not found' });
  return res.json({ updated: true });
});

module.exports = router;
