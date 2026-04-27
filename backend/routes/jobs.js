const router = require('express').Router();
const ctrl = require('../controllers/jobsController');

router.get('/', ctrl.listJobs);
router.post('/', ctrl.jobValidation, ctrl.createJob);
router.get('/:id', ctrl.getJob);
router.put('/:id', ctrl.jobValidation, ctrl.updateJob);
router.delete('/:id', ctrl.deleteJob);

module.exports = router;
