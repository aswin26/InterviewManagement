const pool = require('../config/db');
const { body } = require('express-validator');
const validate = require('../middleware/validateRequest');

const interviewValidation = [
  body('candidate_id').notEmpty().withMessage('Candidate is required'),
  body('job_id').notEmpty().withMessage('Job is required'),
  body('scheduled_at').notEmpty().withMessage('Scheduled date/time is required'),
  body('interviewer_name').notEmpty().withMessage('Interviewer name is required'),
  body('type').isIn(['phone', 'video', 'onsite']).withMessage('Invalid interview type'),
  validate,
];

const BASE_SELECT = `
  SELECT i.*,
    c.name AS candidate_name, c.email AS candidate_email,
    j.title AS job_title
  FROM interviews i
  JOIN candidates c ON i.candidate_id = c.id
  JOIN jobs j ON i.job_id = j.id
`;

async function listInterviews(req, res, next) {
  try {
    const { candidate_id, job_id, status } = req.query;
    const conditions = [];
    const params = [];
    if (candidate_id) { conditions.push('i.candidate_id = ?'); params.push(candidate_id); }
    if (job_id) { conditions.push('i.job_id = ?'); params.push(job_id); }
    if (status) { conditions.push('i.status = ?'); params.push(status); }
    const where = conditions.length ? ' WHERE ' + conditions.join(' AND ') : '';
    const [rows] = await pool.query(BASE_SELECT + where + ' ORDER BY i.scheduled_at DESC', params);
    res.json({ success: true, data: rows });
  } catch (err) {
    next(err);
  }
}

async function getInterview(req, res, next) {
  try {
    const [rows] = await pool.query(BASE_SELECT + ' WHERE i.id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ success: false, error: 'Interview not found' });
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
}

async function createInterview(req, res, next) {
  try {
    const { candidate_id, job_id, scheduled_at, interviewer_name, type, status, notes } = req.body;
    const [result] = await pool.query(
      'INSERT INTO interviews (candidate_id, job_id, scheduled_at, interviewer_name, type, status, notes) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [candidate_id, job_id, scheduled_at, interviewer_name, type, status || 'scheduled', notes || null]
    );
    const [rows] = await pool.query(BASE_SELECT + ' WHERE i.id = ?', [result.insertId]);
    res.status(201).json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
}

async function updateInterview(req, res, next) {
  try {
    const { candidate_id, job_id, scheduled_at, interviewer_name, type, status, notes } = req.body;
    const [result] = await pool.query(
      'UPDATE interviews SET candidate_id=?, job_id=?, scheduled_at=?, interviewer_name=?, type=?, status=?, notes=? WHERE id=?',
      [candidate_id, job_id, scheduled_at, interviewer_name, type, status || 'scheduled', notes || null, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ success: false, error: 'Interview not found' });
    const [rows] = await pool.query(BASE_SELECT + ' WHERE i.id = ?', [req.params.id]);
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
}

async function deleteInterview(req, res, next) {
  try {
    const [result] = await pool.query('DELETE FROM interviews WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ success: false, error: 'Interview not found' });
    res.json({ success: true, data: null });
  } catch (err) {
    next(err);
  }
}

module.exports = { listInterviews, getInterview, createInterview, updateInterview, deleteInterview, interviewValidation };
