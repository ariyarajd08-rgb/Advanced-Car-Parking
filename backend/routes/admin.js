const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Slot = require('../models/Slot');
const Payment = require('../models/Payment');
const User = require('../models/User');
const runReminderChecks = require('../services/reminders');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// Apply admin protection to all routes in this router
router.use(authMiddleware);
router.use(adminMiddleware);

// @route   GET api/admin/dashboard-stats
// @desc    Get dashboard metrics for admin panel
// @access  Private (Admin)
router.get('/dashboard-stats', async (req, res) => {
  try {
    const totalSlots = await Slot.countDocuments();
    const availableSlots = await Slot.countDocuments({ status: 'available' });
    const occupiedSlots = await Slot.countDocuments({ status: 'booked' });
    
    // Get unique customers count
    const bookings = await Booking.find();
    const uniqueCustomerIds = [...new Set(bookings.map(b => b.userId))];
    const totalCustomers = uniqueCustomerIds.length;

    // Payments calculations
    const pendingPaymentsCount = await Payment.countDocuments({ status: 'pending' });
    const overdueBookingsCount = await Booking.countDocuments({ paymentStatus: 'overdue' });

    // Calculate revenue (sum of all Paid payments)
    const paidPayments = await Payment.find({ status: 'paid' });
    const totalRevenue = paidPayments.reduce((acc, p) => acc + p.amount, 0);

    res.json({
      totalSlots,
      availableSlots,
      occupiedSlots,
      totalRevenue,
      totalCustomers,
      pendingPayments: pendingPaymentsCount,
      overduePayments: overdueBookingsCount
    });
  } catch (error) {
    console.error('Fetch admin stats error:', error);
    res.status(500).json({ message: 'Server error fetching dashboard statistics' });
  }
});

// @route   GET api/admin/bookings
// @desc    Get all bookings in system
// @access  Private (Admin)
router.get('/bookings', async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    console.error('Fetch all bookings error:', error);
    res.status(500).json({ message: 'Server error fetching bookings' });
  }
});

// @route   GET api/admin/payments
// @desc    Get all payments/transactions in system
// @access  Private (Admin)
router.get('/payments', async (req, res) => {
  try {
    const payments = await Payment.find().sort({ createdAt: -1 });
    res.json(payments);
  } catch (error) {
    console.error('Fetch all payments error:', error);
    res.status(500).json({ message: 'Server error fetching payments' });
  }
});

// @route   GET api/admin/customers
// @desc    Get all registered customers details
// @access  Private (Admin)
router.get('/customers', async (req, res) => {
  try {
    const customers = await User.find({ role: 'customer' });
    res.json(customers);
  } catch (error) {
    console.error('Fetch all customers error:', error);
    res.status(500).json({ message: 'Server error fetching customers' });
  }
});

// @route   POST api/admin/payments/:bookingId/confirm-cash
// @desc    Admin marks a cash payment as Paid
// @access  Private (Admin)
router.post('/payments/:bookingId/confirm-cash', async (req, res) => {
  const { bookingId } = req.params;

  try {
    const booking = await Booking.findOne({ bookingId });
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Find the latest pending payment for this booking
    const pendingPayments = await Payment.find({ bookingId, status: 'pending' });
    if (pendingPayments.length === 0) {
      return res.status(400).json({ message: 'No pending payment found for this booking' });
    }

    const latestPayment = pendingPayments[pendingPayments.length - 1];

    // Update payment
    await Payment.findByIdAndUpdate(latestPayment._id, {
      $set: {
        status: 'paid',
        paidAt: new Date(),
        transactionId: `CASH-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
      }
    });

    // Update booking paymentStatus
    const updatedBooking = await Booking.findByIdAndUpdate(
      booking._id,
      { $set: { paymentStatus: 'paid' } },
      { new: true }
    );

    res.json({
      message: 'Cash payment confirmed and status updated to Paid',
      booking: updatedBooking
    });
  } catch (error) {
    console.error('Confirm cash payment error:', error);
    res.status(500).json({ message: 'Server error confirming cash payment' });
  }
});

// @route   POST api/admin/slots
// @desc    Add a new parking slot
// @access  Private (Admin)
router.post('/slots', async (req, res) => {
  const { slotNumber } = req.body;
  if (!slotNumber) {
    return res.status(400).json({ message: 'Slot number is required' });
  }

  try {
    const existing = await Slot.findOne({ slotNumber });
    if (existing) {
      return res.status(400).json({ message: 'Slot number already exists' });
    }

    const newSlot = await Slot.create({
      slotNumber,
      status: 'available'
    });

    res.status(201).json(newSlot);
  } catch (error) {
    console.error('Add slot error:', error);
    res.status(500).json({ message: 'Server error adding slot' });
  }
});

// @route   DELETE api/admin/slots/:slotNumber
// @desc    Remove a parking slot
// @access  Private (Admin)
router.delete('/slots/:slotNumber', async (req, res) => {
  const { slotNumber } = req.params;

  try {
    const slot = await Slot.findOne({ slotNumber });
    if (!slot) {
      return res.status(404).json({ message: 'Slot not found' });
    }

    await Slot.deleteOne({ slotNumber });
    res.json({ message: `Slot ${slotNumber} removed successfully` });
  } catch (error) {
    console.error('Delete slot error:', error);
    res.status(500).json({ message: 'Server error deleting slot' });
  }
});

// @route   PUT api/admin/slots/:slotNumber/status
// @desc    Force change status of slot (e.g. maintenance)
// @access  Private (Admin)
router.put('/slots/:slotNumber/status', async (req, res) => {
  const { status } = req.body;
  const { slotNumber } = req.params;

  if (!status) {
    return res.status(400).json({ message: 'Status is required' });
  }

  try {
    const slot = await Slot.findOne({ slotNumber });
    if (!slot) {
      return res.status(404).json({ message: 'Slot not found' });
    }

    const updated = await Slot.findByIdAndUpdate(
      slot._id,
      {
        $set: {
          status,
          bookedBy: status === 'available' ? null : slot.bookedBy
        }
      },
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    console.error('Force update slot status error:', error);
    res.status(500).json({ message: 'Server error updating slot status' });
  }
});

// @route   POST api/admin/trigger-reminders
// @desc    Manually run cron reminder check and send alerts
// @access  Private (Admin)
router.post('/trigger-reminders', async (req, res) => {
  try {
    const notifications = await runReminderChecks();
    res.json({
      message: 'Reminder checks completed successfully',
      remindersSentCount: notifications.length,
      notifications
    });
  } catch (error) {
    console.error('Trigger reminders error:', error);
    res.status(500).json({ message: 'Server error running reminders engine' });
  }
});

module.exports = router;
