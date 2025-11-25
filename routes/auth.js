const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { supabase, logDbError } = require('../config/db');
const { SECRET } = require('../middleware/auth');
const { requireFields } = require('../middleware/validation');

const router = express.Router();

const normalizeUser = (row) => ({
  id: row.id,
  email: row.email,
  name: row.name,
  role: row.role,
  hire_date: row.hire_date,
  salary_rate: row.salary_rate,
  status: row.status,
  created_at: row.created_at
});

router.post('/register', requireFields(['email', 'password', 'name', 'role']), async (req, res) => {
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
      .select('id, email, name, role, hire_date, salary_rate, status')
      .single();

    if (error) {
      logDbError('register insert', error);
      const message = error.code === '23505' ? 'Email already exists' : 'Unable to create user';
      return res.status(400).json({ error: message });
    }

    const user = data;
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, SECRET, { expiresIn: '12h' });
    return res.status(201).json({ user, token });
  } catch (err) {
    return res.status(500).json({ error: 'Registration failed' });
  }
});

router.post('/login', requireFields(['email', 'password']), async (req, res) => {
  const { email, password } = req.body;
  try {
    const { data: row, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email.trim())
      .maybeSingle();

    if (error && error.code !== 'PGRST116') {
      logDbError('login select', error);
      return res.status(500).json({ error: 'Database error' });
    }

    if (!row) return res.status(401).json({ error: 'Invalid credentials' });

    const passwordMatch = await bcrypt.compare(password, row.password_hash);
    if (!passwordMatch) return res.status(401).json({ error: 'Invalid credentials' });

    const user = normalizeUser(row);
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, SECRET, { expiresIn: '12h' });
    return res.json({ user, token });
  } catch (err) {
    return res.status(500).json({ error: 'Login failed' });
  }
});

module.exports = router;
