const express = require('express');
const router = express.Router();
const { getEvents, getEventById, registerEvent, cancelRegistration } = require('../controllers/eventController');
const { protect } = require('../middleware/auth');

router.get('/', getEvents);
router.get('/:id', getEventById);
router.post('/:id/register', protect, registerEvent);
router.delete('/:id/cancel', protect, cancelRegistration);

module.exports = router;
