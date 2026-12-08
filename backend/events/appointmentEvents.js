const EventEmitter = require('events');

// Custom EventEmitter for appointment events (to be implemented in Task 5)
class AppointmentEvents extends EventEmitter {}

module.exports = new AppointmentEvents();
