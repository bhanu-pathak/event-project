// controllers/eventController.js
const events = require('../config/eventData');

exports.getEventDetails = (req, res) => {
  const eventId = parseInt(req.params.id);
  const event = events.find(e => e.id === eventId);
  
  if (!event) {
    return res.status(404).render('error', { 
      title: 'Event Not Found',
      message: 'The event you are looking for does not exist.'
    });
  }
  
  res.render('event-details', { 
    title: event.title,
    event
  });
};