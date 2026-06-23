const createModel = require('./modelHelper');

const bookingSchemaDef = {
  bookingId: { type: String, required: true, unique: true }, // APS-YYYY-XXXXX
  userId: { type: String, required: true },
  slotNumber: { type: String, required: true },
  parkingType: { type: String, enum: ['permanent', 'temporary'], required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  duration: { type: Number, required: true }, // number of months or days
  totalAmount: { type: Number, required: true },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'overdue'], default: 'pending' },
  paymentMethod: { type: String, enum: ['online', 'cash'], required: true },
  
  // Customer & Vehicle details
  customerName: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  address: { type: String, required: true },
  carCompany: { type: String, required: true },
  carModel: { type: String, required: true },
  vehicleNumber: { type: String, required: true },
  
  createdAt: { type: Date, default: Date.now }
};

const Booking = createModel('Booking', bookingSchemaDef);

module.exports = Booking;
