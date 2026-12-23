const express = require('express');
const pool = require('../db');

const router = express.Router();
const NAME_MAX_LENGTH = 80;
const MESSAGE_MAX_LENGTH = 1000;
const DEFAULT_PAGE_SIZE = 10;
const MAX_PAGE_SIZE = 50;

function positiveInteger(value, fallback) {
  if (value === undefined) {
    return fallback;
  }

  if (typeof value !== 'string' || !/^[1-9]\d*$/.test(value)) {
    return null;
  }

  const parsed = Number(value);
  return Number.isSafeInteger(parsed) ? parsed : null;
}

router.get('/', async (req, res, next) => {
  const page = positiveInteger(req.query.page, 1);
  const requestedLimit = positiveInteger(req.query.limit, DEFAULT_PAGE_SIZE);

  if (page === null || requestedLimit === null) {
    return res.status(400).json({ error: 'Page and limit must be positive integers.' });
  }

  const limit = Math.min(requestedLimit, MAX_PAGE_SIZE);
  if (page > Math.floor(Number.MAX_SAFE_INTEGER / limit)) {
    return res.status(400).json({ error: 'Page is too large.' });
  }
  const offset = (page - 1) * limit;

  try {
    const [[{ total }]] = await pool.query('SELECT COUNT(*) AS total FROM messages');
    const [messages] = await pool.execute(
      'SELECT id, name, message, created_at FROM messages ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?',
      [limit, offset]
    );

    res.json({
      messages,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  const { name, message } = req.body || {};

  if (typeof name !== 'string' || typeof message !== 'string') {
    return res.status(400).json({ error: 'Name and message must be text.' });
  }

  const trimmedName = name.trim();
  const trimmedMessage = message.trim();

  if (!trimmedName || trimmedName.length > NAME_MAX_LENGTH) {
    return res.status(400).json({ error: `Name is required and must be ${NAME_MAX_LENGTH} characters or fewer.` });
  }

  if (!trimmedMessage || trimmedMessage.length > MESSAGE_MAX_LENGTH) {
    return res.status(400).json({ error: `Message is required and must be ${MESSAGE_MAX_LENGTH} characters or fewer.` });
  }

  try {
    const [result] = await pool.execute(
      'INSERT INTO messages (name, message) VALUES (?, ?)',
      [trimmedName, trimmedMessage]
    );
    const [rows] = await pool.execute(
      'SELECT id, name, message, created_at FROM messages WHERE id = ?',
      [result.insertId]
    );

    res.status(201).json({ message: rows[0] });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
