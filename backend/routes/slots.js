const express = require('express');
const router = express.Router();
const Slot = require('../models/Slot');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// @route   GET api/slots
// @desc    Get all parking slots
// @access  Public
router.get('/', async (req, res) => {
  try {
    const slots = await Slot.find();
    res.json(slots);
  } catch (error) {
    console.error('Fetch slots error:', error);
    res.status(500).json({ message: 'Server error fetching slots' });
  }
});

// @route   POST api/slots/initialize
// @desc    Seed slots (internal/admin action, auto-called at startup, but exposed if needed)
// @access  Public
router.post('/initialize', async (req, res) => {
  try {
    const count = await Slot.countDocuments();
    if (count > 0) {
      return res.json({ message: 'Slots already initialized', count });
    }

    const slotsToCreate = [];
    // Left side L1 to L20
    for (let i = 1; i <= 20; i++) {
      slotsToCreate.push({
        slotNumber: `L${i}`,
        status: 'available',
        price: 0,
        type: 'none'
      });
    }
    // Right side R1 to R20
    for (let i = 1; i <= 20; i++) {
      slotsToCreate.push({
        slotNumber: `R${i}`,
        status: 'available',
        price: 0,
        type: 'none'
      });
    }

    // Since we use the Mongoose wrapper, we can create them one-by-one or via loop
    const createdSlots = [];
    for (const slot of slotsToCreate) {
      const newSlot = await Slot.create(slot);
      createdSlots.push(newSlot);
    }

    res.json({ message: 'Slots initialized successfully', count: createdSlots.length });
  } catch (error) {
    console.error('Initialize slots error:', error);
    res.status(500).json({ message: 'Server error initializing slots' });
  }
});

// @route   PUT api/slots/:slotNumber/status
// @desc    Update a slot's status
// @access  Private
router.put('/:slotNumber/status', authMiddleware, async (req, res) => {
  const { status, type } = req.body;
  const { slotNumber } = req.params;

  if (!status) {
    return res.status(400).json({ message: 'Please provide status' });
  }

  try {
    const slot = await Slot.findOne({ slotNumber });
    if (!slot) {
      return res.status(404).json({ message: 'Slot not found' });
    }

    // Only admins or the booking system should set status.
    // If setting to 'selected', allow it for user. If 'booked', booking router handles it.
    const updatedSlot = await Slot.findByIdAndUpdate(
      slot._id,
      { 
        $set: { 
          status, 
          type: type || slot.type,
          bookedBy: status === 'available' ? null : (status === 'selected' ? req.user.id : slot.bookedBy)
        } 
      },
      { new: true }
    );

    res.json(updatedSlot);
  } catch (error) {
    console.error('Update slot status error:', error);
    res.status(500).json({ message: 'Server error updating slot' });
  }
});

module.exports = router;
