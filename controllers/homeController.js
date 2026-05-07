// controllers/homeController.js
const events = require('../config/eventData');

exports.getHomePage = (req, res) => {
  res.render('index', { 
    title: 'EventHub - Discover Amazing Events',
    events: events.slice(0, 6)
  });
};