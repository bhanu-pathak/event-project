// routes/booking.js
const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');

router.get('/:eventId', bookingController.getBookingForm);
router.post('/submit', bookingController.submitBooking);

module.exports = router;