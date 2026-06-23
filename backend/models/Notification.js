const createModel = require('./modelHelper');

const notificationSchemaDef = {
  userId: { type: String, required: true },
  bookingId: { type: String, required: true },
  message: { type: String, required: true },
  type: { type: String, enum: ['reminder', 'confirmation', 'overdue'], required: true },
  status: { type: String, enum: ['sent', 'pending'], default: 'sent' },
  channel: { type: String, enum: ['email', 'sms', 'both'], required: true },
  createdAt: { type: Date, default: Date.now }
};

const Notification = createModel('Notification', notificationSchemaDef);

module.exports = Notification;
