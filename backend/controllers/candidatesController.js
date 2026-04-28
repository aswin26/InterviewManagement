const pool = require('../config/db');
const { body } = require('express-validator');
const validate = require('../middleware/validateRequest');

const candidateValidation = [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  validate,
];

async function listCandidates(req, res, next) {
  try {
    const { job_id } = req.query;
    let sql = `
      SELECT c.*, j.title AS job_title
      FROM candidates c
      LEFT JOIN jobs j ON c.job_id = j.id
    `;
    const params = [];
    if (job_id) {
      sql += ' WHERE c.job_id = ?';
      params.push(job_id);
    }
    sql += ' ORDER BY c.created_at DESC';
    const [rows] = await pool.query(sql, params);
    res.json({ success: true, data: rows });
  } catch (err) {
    next(err);
  }
}

async function getCandidate(req, res, next) {
  try {
    const [rows] = await pool.query(
      `SELECT c.*, j.title AS job_title
       FROM candidates c
       LEFT JOIN jobs j ON c.job_id = j.id
       WHERE c.id = ?`,
      [req.params.id]
    );
    if (!rows.length) return res.status(404).json({ success: false, error: 'Candidate not found' });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
}

async function createCandidate(req, res, next) {
  try {
    const { name, email, phone, resume_link, job_id } = req.body;
    const [result] = await pool.query(
      'INSERT INTO candidates (name, email, phone, resume_link, job_id) VALUES (?, ?, ?, ?, ?)',
      [name, email, phone || null, resume_link || null, job_id || null]
    );
    const [rows] = await pool.query(
      `SELECT c.*, j.title AS job_title FROM candidates c LEFT JOIN jobs j ON c.job_id = j.id WHERE c.id = ?`,
      [result.insertId]
    );
    res.status(201).json({ success: true, data: rows[0] });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ success: false, error: 'Email already exists' });
    }
    next(err);
  }
}

async function updateCandidate(req, res, next) {
  try {
    const { name, email, phone, resume_link, job_id } = req.body;
    const [result] = await pool.query(
      'UPDATE candidates SET name=?, email=?, phone=?, resume_link=?, job_id=? WHERE id=?',
      [name, email, phone || null, resume_link || null, job_id || null, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ success: false, error: 'Candidate not found' });
    const [rows] = await pool.query(
      `SELECT c.*, j.title AS job_title FROM candidates c LEFT JOIN jobs j ON c.job_id = j.id WHERE c.id = ?`,
      [req.params.id]
    );
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ success: false, error: 'Email already exists' });
    }
    next(err);
  }
}

async function deleteCandidate(req, res, next) {
  try {
    const [result] = await pool.query('DELETE FROM candidates WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ success: false, error: 'Candidate not found' });
    res.json({ success: true, data: null });
  } catch (err) {
    next(err);
  }
}

module.exports = { listCandidates, getCandidate, createCandidate, updateCandidate, deleteCandidate, candidateValidation };
