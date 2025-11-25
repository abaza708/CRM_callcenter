const express = require('express');
const { supabase, logDbError } = require('../config/db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/', requireAuth, async (_req, res) => {
  try {
    const [leadCountResult, callCountResult, latestLeadResult, latestCallResult] = await Promise.all([
      supabase.from('leads').select('id', { count: 'exact', head: true }),
      supabase.from('call_attempts').select('id', { count: 'exact', head: true }),
      supabase.from('leads').select('*').order('created_at', { ascending: false }).limit(1).maybeSingle(),
      supabase.from('call_attempts').select('*').order('created_at', { ascending: false }).limit(1).maybeSingle()
    ]);

    if (leadCountResult.error) logDbError('lead count', leadCountResult.error);
    if (callCountResult.error) logDbError('call count', callCountResult.error);
    if (latestLeadResult.error) logDbError('latest lead', latestLeadResult.error);
    if (latestCallResult.error) logDbError('latest call', latestCallResult.error);

    if (leadCountResult.error || callCountResult.error || latestLeadResult.error || latestCallResult.error) {
      return res.status(500).json({ error: 'Failed to load notification summary' });
    }

    return res.json({
      counts: {
        leads: leadCountResult.count || 0,
        call_attempts: callCountResult.count || 0
      },
      recent: {
        lead: latestLeadResult.data || null,
        call_attempt: latestCallResult.data || null
      }
    });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to load notification summary' });
  }
});

module.exports = router;
