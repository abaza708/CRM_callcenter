const express = require('express');
const db = require('../config/db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

const getAsync = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) return reject(err);
      resolve(row);
    });
  });

router.get('/', requireAuth, async (_req, res) => {
  try {
    const [leadCount, callCount, latestLead, latestCall] = await Promise.all([
      getAsync('SELECT COUNT(*) as total_leads FROM leads'),
      getAsync('SELECT COUNT(*) as total_calls FROM call_attempts'),
      getAsync('SELECT * FROM leads ORDER BY created_at DESC LIMIT 1'),
      getAsync('SELECT * FROM call_attempts ORDER BY created_at DESC LIMIT 1')
    ]);

    return res.json({
      counts: {
        leads: leadCount.total_leads,
        call_attempts: callCount.total_calls
      },
      recent: {
        lead: latestLead || null,
        call_attempt: latestCall || null
      }
    });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to load notification summary' });
  }
});

module.exports = router;
