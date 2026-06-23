const createModel = require('./modelHelper');

const slotSchemaDef = {
  slotNumber: { type: String, required: true, unique: true }, // L1-L20, R1-R20
  status: { type: String, enum: ['available', 'booked', 'selected', 'maintenance'], default: 'available' },
  bookedBy: { type: String, default: null }, // User ID
  price: { type: Number, default: 0 },
  type: { type: String, enum: ['permanent', 'temporary', 'none'], default: 'none' },
  updatedAt: { type: Date, default: Date.now }
};

const Slot = createModel('Slot', slotSchemaDef);

module.exports = Slot;
