const pool = require('../config/db');
const { body } = require('express-validator');
const validate = require('../middleware/validateRequest');

const feedbackValidation = [
  body('interview_id').notEmpty().withMessage('Interview is required'),
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('recommendation').isIn(['hire', 'no_hire', 'hold']).withMessage('Invalid recommendation'),
  validate,
];

async function listFeedback(req, res, next) {
  try {
    const { interview_id } = req.query;
    let sql = 'SELECT * FROM feedback';
    const params = [];
    if (interview_id) {
      sql += ' WHERE interview_id = ?';
      params.push(interview_id);
    }
    sql += ' ORDER BY created_at DESC';
    const [rows] = await pool.query(sql, params);
    res.json({ success: true, data: rows });
  } catch (err) {
    next(err);
  }
}

async function getFeedback(req, res, next) {
  try {
    const [rows] = await pool.query('SELECT * FROM feedback WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ success: false, error: 'Feedback not found' });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
}

async function createFeedback(req, res, next) {
  try {
    const { interview_id, rating, notes, recommendation, submitted_by } = req.body;
    const [result] = await pool.query(
      'INSERT INTO feedback (interview_id, rating, notes, recommendation, submitted_by) VALUES (?, ?, ?, ?, ?)',
      [interview_id, rating, notes || null, recommendation, submitted_by || null]
    );
    const [rows] = await pool.query('SELECT * FROM feedback WHERE id = ?', [result.insertId]);
    res.status(201).json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
}

async function updateFeedback(req, res, next) {
  try {
    const { rating, notes, recommendation, submitted_by } = req.body;
    const [result] = await pool.query(
      'UPDATE feedback SET rating=?, notes=?, recommendation=?, submitted_by=? WHERE id=?',
      [rating, notes || null, recommendation, submitted_by || null, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ success: false, error: 'Feedback not found' });
    const [rows] = await pool.query('SELECT * FROM feedback WHERE id = ?', [req.params.id]);
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
}

async function deleteFeedback(req, res, next) {
  try {
    const [result] = await pool.query('DELETE FROM feedback WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ success: false, error: 'Feedback not found' });
    res.json({ success: true, data: null });
  } catch (err) {
    next(err);
  }
}

module.exports = { listFeedback, getFeedback, createFeedback, updateFeedback, deleteFeedback, feedbackValidation };
