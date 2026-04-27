const router = require('express').Router();
const ctrl = require('../controllers/candidatesController');

router.get('/', ctrl.listCandidates);
router.post('/', ctrl.candidateValidation, ctrl.createCandidate);
router.get('/:id', ctrl.getCandidate);
router.put('/:id', ctrl.candidateValidation, ctrl.updateCandidate);
router.delete('/:id', ctrl.deleteCandidate);

module.exports = router;
