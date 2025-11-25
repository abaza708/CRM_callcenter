const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../config/db');
const { requireAuth } = require('../middleware/auth');
const { requireFields } = require('../middleware/validation');

const router = express.Router();

router.get('/', requireAuth, (req, res) => {
  db.all('SELECT id, email, name, role, hire_date, salary_rate, status, created_at FROM users', [], (err, rows) => {
    if (err) return res.status(500).json({ error: 'Failed to load users' });
    return res.json(rows);
  });
});

router.put('/:id', requireAuth, (req, res) => {
  const { name, role, hire_date, salary_rate, status } = req.body;
  const { id } = req.params;
  db.run(
    `UPDATE users SET name = COALESCE(?, name), role = COALESCE(?, role), hire_date = COALESCE(?, hire_date), salary_rate = COALESCE(?, salary_rate), status = COALESCE(?, status) WHERE id = ?`,
    [name, role, hire_date, salary_rate, status, id],
    function(err) {
      if (err) return res.status(500).json({ error: 'Unable to update user' });
      if (this.changes === 0) return res.status(404).json({ error: 'User not found' });
      return res.json({ updated: true });
    }
  );
});

router.post('/', requireAuth, requireFields(['email', 'password', 'name', 'role']), async (req, res) => {
  const { email, password, name, role, hire_date, salary_rate, status } = req.body;
  try {
    const password_hash = await bcrypt.hash(password, 10);
    db.run(
      `INSERT INTO users (email, password_hash, name, role, hire_date, salary_rate, status) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [email, password_hash, name, role, hire_date || null, salary_rate || null, status || 'active'],
      function(err) {
        if (err) {
          const message = err?.code === 'SQLITE_CONSTRAINT' ? 'Email already exists' : 'Unable to create user';
          return res.status(400).json({ error: message });
        }
        return res.status(201).json({ id: this.lastID });
      }
    );
  } catch (error) {
    return res.status(500).json({ error: 'Unable to hash password' });
  }
});

router.delete('/:id', requireAuth, (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM users WHERE id = ?', [id], function(err) {
    if (err) return res.status(500).json({ error: 'Unable to delete user' });
    if (this.changes === 0) return res.status(404).json({ error: 'User not found' });
    return res.json({ deleted: true });
  });
});

module.exports = router;
