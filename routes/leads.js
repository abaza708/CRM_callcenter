const express = require('express');
const { supabase, logDbError } = require('../config/db');
const { requireAuth } = require('../middleware/auth');
const { requireFields } = require('../middleware/validation');

const router = express.Router();

router.get('/', requireAuth, async (req, res) => {
  const { stage } = req.query;
  let query = supabase.from('leads').select('*').order('created_at', { ascending: false });

  if (stage) {
    query = query.eq('stage', stage);
  }

  const { data, error } = await query;

  if (error) {
    logDbError('list leads', error);
    return res.status(500).json({ error: 'Failed to load leads' });
  }

  return res.json(data || []);
});

router.post('/', requireAuth, requireFields(['lead_name', 'phone_number']), async (req, res) => {
  const {
    lead_name,
    phone_number,
    manager,
    chat_id,
    geo,
    stage,
    individual_request,
    call_source,
    payment_amount,
    payment_status,
    created_by,
    assigned_to
  } = req.body;

  const payload = {
    lead_name: lead_name.trim(),
    phone_number: phone_number.trim(),
    manager: manager || null,
    chat_id: chat_id || null,
    geo: geo || null,
    stage: stage || 'new',
    individual_request: individual_request || null,
    call_source: call_source || null,
    payment_amount: payment_amount || null,
    payment_status: payment_status || 'pending',
    created_by: created_by || req.user?.id || null,
    assigned_to: assigned_to || null
  };

  const { data, error } = await supabase
    .from('leads')
    .insert([payload])
    .select('id')
    .single();

  if (error) {
    logDbError('create lead', error);
    return res.status(500).json({ error: 'Unable to create lead' });
  }

  return res.status(201).json({ id: data.id });
});

router.put('/:id', requireAuth, async (req, res) => {
  const { id } = req.params;
  const {
    lead_name,
    phone_number,
    manager,
    chat_id,
    geo,
    stage,
    individual_request,
    call_source,
    payment_amount,
    payment_status,
    assigned_to
  } = req.body;

  const updates = {
    lead_name: lead_name ?? undefined,
    phone_number: phone_number ?? undefined,
    manager: manager ?? undefined,
    chat_id: chat_id ?? undefined,
    geo: geo ?? undefined,
    stage: stage ?? undefined,
    individual_request: individual_request ?? undefined,
    call_source: call_source ?? undefined,
    payment_amount: payment_amount ?? undefined,
    payment_status: payment_status ?? undefined,
    assigned_to: assigned_to ?? undefined
  };

  const { data, error } = await supabase
    .from('leads')
    .update(updates)
    .eq('id', id)
    .select('id');

  if (error) {
    logDbError('update lead', error);
    return res.status(500).json({ error: 'Unable to update lead' });
  }

  if (!data || data.length === 0) return res.status(404).json({ error: 'Lead not found' });
  return res.json({ updated: true });
});

router.delete('/:id', requireAuth, async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase.from('leads').delete().eq('id', id).select('id');

  if (error) {
    logDbError('delete lead', error);
    return res.status(500).json({ error: 'Unable to delete lead' });
  }

  if (!data || data.length === 0) return res.status(404).json({ error: 'Lead not found' });
  return res.json({ deleted: true });
});

module.exports = router;
