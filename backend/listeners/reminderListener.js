const appointmentEvents = require('../events/appointmentEvents');

appointmentEvents.on('appointment-booked', async ({ appointmentNo, doctorName, date, timeSlot }) => {
  try {
    const formattedDate = new Date(date).toISOString().slice(0, 10);
    console.log(
      `[REMINDER] start (${new Date().toISOString()}) - Sending SMS for ${appointmentNo} with ${doctorName} on ${formattedDate} at ${timeSlot}`
    );

    // Simulate a 2-second SMS gateway delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log(
      `[REMINDER] done (${new Date().toISOString()}) - SMS reminder sent for ${appointmentNo}`
    );
  } catch (error) {
    console.error(`[REMINDER] error (${new Date().toISOString()}):`, error.message);
  }
});
