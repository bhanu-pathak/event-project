// controllers/bookingController.js
const events = require('../config/eventData');

exports.getBookingForm = (req, res) => {
  const eventId = parseInt(req.params.eventId);
  const event = events.find(e => e.id === eventId);
  
  if (!event) {
    return res.status(404).render('error', { 
      title: 'Event Not Found',
      message: 'Cannot book tickets for this event.'
    });
  }
  
  res.render('booking-form', { 
    title: `Book Tickets - ${event.title}`,
    event
  });
};

exports.submitBooking = (req, res) => {
  const { fullName, email, phone, organization, tickets, eventName } = req.body;
  
  // Basic validation
  const errors = [];
  if (!fullName || fullName.trim().length < 2) errors.push('Full name is required (min 2 characters)');
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) errors.push('Valid email is required');
  if (!phone || phone.trim().length < 10) errors.push('Valid phone number is required');
  if (!tickets || tickets < 1 || tickets > 10) errors.push('Number of tickets must be between 1 and 10');
  
  if (errors.length > 0) {
    const event = events.find(e => e.title === eventName);
    return res.render('booking-form', {
      title: 'Booking Error',
      event: event || {},
      errors,
      formData: req.body
    });
  }
  
  // In a real app, save to database here
  res.render('booking-success', {
    title: 'Booking Confirmed',
    booking: {
      name: fullName,
      email,
      tickets,
      event: eventName,
      bookingId: 'BK' + Date.now()
    }
  });
};