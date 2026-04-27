const pool = require('../config/db');
const { body } = require('express-validator');
const validate = require('../middleware/validateRequest');

const jobValidation = [
  body('title').notEmpty().withMessage('Title is required'),
  body('status').optional().isIn(['open', 'closed', 'on_hold']).withMessage('Invalid status'),
  validate,
];

async function listJobs(req, res, next) {
  try {
    const { status } = req.query;
    let sql = 'SELECT * FROM jobs';
    const params = [];
    if (status) {
      sql += ' WHERE status = ?';
      params.push(status);
    }
    sql += ' ORDER BY created_at DESC';
    const [rows] = await pool.query(sql, params);
    res.json({ success: true, data: rows });
  } catch (err) {
    next(err);
  }
}

async function getJob(req, res, next) {
  try {
    const [rows] = await pool.query('SELECT * FROM jobs WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ success: false, error: 'Job not found' });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
}

async function createJob(req, res, next) {
  try {
    const { title, description, department, status } = req.body;
    const [result] = await pool.query(
      'INSERT INTO jobs (title, description, department, status) VALUES (?, ?, ?, ?)',
      [title, description || null, department || null, status || 'open']
    );
    const [rows] = await pool.query('SELECT * FROM jobs WHERE id = ?', [result.insertId]);
    res.status(201).json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
}

async function updateJob(req, res, next) {
  try {
    const { title, description, department, status } = req.body;
    const [result] = await pool.query(
      'UPDATE jobs SET title=?, description=?, department=?, status=? WHERE id=?',
      [title, description || null, department || null, status || 'open', req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ success: false, error: 'Job not found' });
    const [rows] = await pool.query('SELECT * FROM jobs WHERE id = ?', [req.params.id]);
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
}

async function deleteJob(req, res, next) {
  try {
    const [result] = await pool.query('DELETE FROM jobs WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ success: false, error: 'Job not found' });
    res.json({ success: true, data: null });
  } catch (err) {
    next(err);
  }
}

module.exports = { listJobs, getJob, createJob, updateJob, deleteJob, jobValidation };
