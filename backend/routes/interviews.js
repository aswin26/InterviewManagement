const router = require('express').Router();
const ctrl = require('../controllers/interviewsController');

router.get('/', ctrl.listInterviews);
router.post('/', ctrl.interviewValidation, ctrl.createInterview);
router.get('/:id', ctrl.getInterview);
router.put('/:id', ctrl.interviewValidation, ctrl.updateInterview);
router.delete('/:id', ctrl.deleteInterview);

module.exports = router;
