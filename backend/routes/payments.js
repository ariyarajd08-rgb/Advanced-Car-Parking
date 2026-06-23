const express = require('express');
const router = express.Router();
const Payment = require('../models/Payment');
const Booking = require('../models/Booking');
const { authMiddleware } = require('../middleware/auth');

// @route   POST api/payments/confirm
// @desc    Confirm an online payment
// @access  Private
router.post('/confirm', authMiddleware, async (req, res) => {
  const { bookingId, upiId, transactionId } = req.body;

  if (!bookingId) {
    return res.status(400).json({ message: 'Booking ID is required' });
  }

  try {
    const booking = await Booking.findOne({ bookingId });
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Find the latest pending payment for this booking
    const payments = await Payment.find({ bookingId, status: 'pending' });
    if (payments.length === 0) {
      return res.status(400).json({ message: 'No pending payment found for this booking' });
    }

    // Update latest payment to Paid
    const latestPayment = payments[payments.length - 1];
    await Payment.findByIdAndUpdate(latestPayment._id, {
      $set: {
        status: 'paid',
        paidAt: new Date(),
        upiId: upiId || 'GPay/PhonePe',
        transactionId: transactionId || `TXN-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
      }
    });

    // Update Booking status to Paid
    const updatedBooking = await Booking.findByIdAndUpdate(
      booking._id,
      { $set: { paymentStatus: 'paid' } },
      { new: true }
    );

    res.json({
      message: 'Payment confirmed successfully',
      booking: updatedBooking
    });
  } catch (error) {
    console.error('Confirm payment error:', error);
    res.status(500).json({ message: 'Server error confirming payment' });
  }
});

// @route   GET api/payments/user
// @desc    Get all payments for the logged in user
// @access  Private
router.get('/user', authMiddleware, async (req, res) => {
  try {
    const payments = await Payment.find({ userId: req.user.id });
    res.json(payments);
  } catch (error) {
    console.error('Get user payments error:', error);
    res.status(500).json({ message: 'Server error getting payments' });
  }
});

module.exports = router;
