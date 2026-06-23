const createModel = require('./modelHelper');

const paymentSchemaDef = {
  bookingId: { type: String, required: true },
  userId: { type: String, required: true },
  amount: { type: Number, required: true },
  status: { type: String, enum: ['pending', 'paid'], default: 'pending' },
  paymentMethod: { type: String, enum: ['online', 'cash'], required: true },
  paidAt: { type: Date },
  upiId: { type: String },
  transactionId: { type: String },
  createdAt: { type: Date, default: Date.now }
};

const Payment = createModel('Payment', paymentSchemaDef);

module.exports = Payment;
