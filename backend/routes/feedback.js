const router = require('express').Router();
const ctrl = require('../controllers/feedbackController');

router.get('/', ctrl.listFeedback);
router.post('/', ctrl.feedbackValidation, ctrl.createFeedback);
router.get('/:id', ctrl.getFeedback);
router.put('/:id', ctrl.feedbackValidation, ctrl.updateFeedback);
router.delete('/:id', ctrl.deleteFeedback);

module.exports = router;
