const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Slot = require('../models/Slot');
const Payment = require('../models/Payment');
const Notification = require('../models/Notification');
const { authMiddleware } = require('../middleware/auth');

// @route   POST api/bookings
// @desc    Create a new booking
// @access  Private
router.post('/', authMiddleware, async (req, res) => {
  const {
    slotNumber,
    parkingType,
    startDate,
    endDate,
    duration,
    totalAmount,
    paymentMethod,
    customerName,
    phoneNumber,
    address,
    carCompany,
    carModel,
    vehicleNumber
  } = req.body;

  // Validations
  if (!slotNumber || !parkingType || !startDate || !endDate || !duration || !totalAmount || 
      !paymentMethod || !customerName || !phoneNumber || !address || !carCompany || !carModel || !vehicleNumber) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    // 1. Double check slot availability
    const slot = await Slot.findOne({ slotNumber });
    if (!slot) {
      return res.status(404).json({ message: 'Slot not found' });
    }
    if (slot.status === 'booked') {
      return res.status(400).json({ message: 'Slot is already booked' });
    }

    // 2. Generate Unique Booking ID (APS-YYYY-00001)
    const count = await Booking.countDocuments();
    const currentYear = new Date().getFullYear();
    const sequence = String(count + 1).padStart(5, '0');
    const bookingId = `APS-${currentYear}-${sequence}`;

    // 3. Determine initial payment status
    // Cash payment is pending. Online payment starts pending and will be set to paid when they complete the QR flow.
    const paymentStatus = 'pending';

    // 4. Create Booking
    const newBooking = await Booking.create({
      bookingId,
      userId: req.user.id,
      slotNumber,
      parkingType,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      duration,
      totalAmount,
      paymentStatus,
      paymentMethod,
      customerName,
      phoneNumber,
      address,
      carCompany,
      carModel,
      vehicleNumber
    });

    // 5. Update Slot status to booked
    await Slot.findByIdAndUpdate(slot._id, {
      $set: {
        status: 'booked',
        type: parkingType,
        bookedBy: req.user.id
      }
    });

    // 6. Create Payment Record
    const newPayment = await Payment.create({
      bookingId,
      userId: req.user.id,
      amount: totalAmount,
      status: 'pending',
      paymentMethod
    });

    // 7. Create Notification (Simulated Email & SMS Booking Confirmation)
    const channel = paymentMethod === 'online' ? 'email' : 'sms';
    const notifyMsg = `Dear ${customerName}, your booking for slot ${slotNumber} is confirmed. Booking ID: ${bookingId}. Amount: ₹${totalAmount}. Please pay at ${paymentMethod === 'online' ? 'the online portal' : 'the parking office'}.`;
    
    await Notification.create({
      userId: req.user.id,
      bookingId,
      message: notifyMsg,
      type: 'confirmation',
      channel,
      status: 'sent'
    });

    // Output to server logs for verification (SMS / Email Simulation)
    console.log(`\n--- SIMULATED NOTIFICATION SENT ---`);
    console.log(`Channel: ${channel.toUpperCase()}`);
    console.log(`To User: ${customerName} (${phoneNumber} / ${req.user.email})`);
    console.log(`Message: ${notifyMsg}`);
    console.log(`------------------------------------\n`);

    res.status(201).json({
      message: 'Booking created successfully',
      booking: newBooking,
      payment: newPayment
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ message: 'Server error creating booking' });
  }
});

// @route   GET api/bookings/user
// @desc    Get active bookings for current logged in user
// @access  Private
router.get('/user', authMiddleware, async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user.id });
    res.json(bookings);
  } catch (error) {
    console.error('Fetch user bookings error:', error);
    res.status(500).json({ message: 'Server error fetching bookings' });
  }
});

// @route   GET api/bookings/:bookingId
// @desc    Get booking details by ID
// @access  Private
router.get('/:bookingId', authMiddleware, async (req, res) => {
  try {
    const booking = await Booking.findOne({ bookingId: req.params.bookingId });
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    // Only owner or admin can view
    if (booking.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    res.json(booking);
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({ message: 'Server error getting booking' });
  }
});

// @route   POST api/bookings/:bookingId/renew
// @desc    Renew a booking (extend months/days)
// @access  Private
router.post('/:bookingId/renew', authMiddleware, async (req, res) => {
  const { additionalDuration, paymentMethod } = req.body;
  if (!additionalDuration || !paymentMethod) {
    return res.status(400).json({ message: 'Additional duration and payment method are required' });
  }

  try {
    const booking = await Booking.findOne({ bookingId: req.params.bookingId });
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    let additionalCost = 0;
    let newEndDate = new Date(booking.endDate);

    if (booking.parkingType === 'permanent') {
      additionalCost = additionalDuration * 1500; // ₹1500 per month
      newEndDate.setMonth(newEndDate.getMonth() + Number(additionalDuration));
    } else {
      additionalCost = additionalDuration * 100; // ₹100 per day
      newEndDate.setDate(newEndDate.getDate() + Number(additionalDuration));
    }

    const updatedBooking = await Booking.findByIdAndUpdate(
      booking._id,
      {
        $set: {
          endDate: newEndDate,
          duration: booking.duration + Number(additionalDuration),
          totalAmount: booking.totalAmount + additionalCost,
          paymentStatus: 'pending', // renew triggers a new payment pending status
          paymentMethod
        }
      },
      { new: true }
    );

    // Create a new Payment entry for the renewal
    await Payment.create({
      bookingId: booking.bookingId,
      userId: req.user.id,
      amount: additionalCost,
      status: 'pending',
      paymentMethod
    });

    res.json({
      message: 'Booking renewed successfully. Payment pending.',
      booking: updatedBooking
    });
  } catch (error) {
    console.error('Renew booking error:', error);
    res.status(500).json({ message: 'Server error renewing booking' });
  }
});

module.exports = router;
