const express = require('express');
const bcrypt = require('bcryptjs');
const { supabase, logDbError } = require('../config/db');
const { requireAuth } = require('../middleware/auth');
const { requireFields } = require('../middleware/validation');

const router = express.Router();

router.get('/', requireAuth, async (_req, res) => {
  const { data, error } = await supabase
    .from('users')
    .select('id, email, name, role, hire_date, salary_rate, status, created_at')
    .order('created_at', { ascending: true });

  if (error) {
    logDbError('list users', error);
    return res.status(500).json({ error: 'Failed to load users' });
  }

  return res.json(data || []);
});

router.put('/:id', requireAuth, async (req, res) => {
  const { name, role, hire_date, salary_rate, status } = req.body;
  const { id } = req.params;

  const updates = {
    name: name ?? undefined,
    role: role ?? undefined,
    hire_date: hire_date ?? undefined,
    salary_rate: salary_rate ?? undefined,
    status: status ?? undefined
  };

  const { data, error } = await supabase
    .from('users')
    .update(updates)
    .eq('id', id)
    .select('id');

  if (error) {
    logDbError('update user', error);
    return res.status(500).json({ error: 'Unable to update user' });
  }

  if (!data || data.length === 0) return res.status(404).json({ error: 'User not found' });
  return res.json({ updated: true });
});

router.post('/', requireAuth, requireFields(['email', 'password', 'name', 'role']), async (req, res) => {
  const { email, password, name, role, hire_date, salary_rate, status } = req.body;
  try {
    const password_hash = await bcrypt.hash(password, 10);
    const { data, error } = await supabase
      .from('users')
      .insert([
        {
          email: email.trim(),
          password_hash,
          name: name.trim(),
          role: role.trim(),
          hire_date: hire_date || null,
          salary_rate: salary_rate || null,
          status: status || 'active'
        }
      ])
      .select('id')
      .single();

    if (error) {
      logDbError('create user', error);
      const message = error.code === '23505' ? 'Email already exists' : 'Unable to create user';
      return res.status(400).json({ error: message });
    }

    return res.status(201).json({ id: data.id });
  } catch (err) {
    return res.status(500).json({ error: 'Unable to hash password' });
  }
});

router.delete('/:id', requireAuth, async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase.from('users').delete().eq('id', id).select('id');

  if (error) {
    logDbError('delete user', error);
    return res.status(500).json({ error: 'Unable to delete user' });
  }

  if (!data || data.length === 0) return res.status(404).json({ error: 'User not found' });
  return res.json({ deleted: true });
});

module.exports = router;
