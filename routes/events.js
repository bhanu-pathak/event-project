// routes/events.js
const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');

router.get('/:id', eventController.getEventDetails);

module.exports = router;