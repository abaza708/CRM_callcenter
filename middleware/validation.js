const isMissing = (value) => value === undefined || value === null || value === '';

const requireFields = (fields) => (req, res, next) => {
  const missing = fields.filter((field) => isMissing(req.body[field]));
  if (missing.length) {
    return res.status(400).json({ error: `Missing fields: ${missing.join(', ')}` });
  }
  return next();
};

module.exports = { requireFields };
