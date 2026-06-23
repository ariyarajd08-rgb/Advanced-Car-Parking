const Booking = require('../models/Booking');
const Notification = require('../models/Notification');
const User = require('../models/User');

const runReminderChecks = async () => {
  try {
    const bookings = await Booking.find();
    const now = new Date();
    const notificationsCreated = [];

    for (const booking of bookings) {
      const endDate = new Date(booking.endDate);
      const diffTime = endDate - now;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      // Fetch user details for notification
      const user = await User.findById(booking.userId);
      const email = user ? user.email : 'customer@aps.com';
      const name = booking.customerName || (user ? user.name : 'Valued Customer');

      let statusChanged = false;
      let newStatus = booking.paymentStatus;

      // Grace period: 2 to 3 days after due date (endDate)
      // If payment is pending and we are past the endDate + grace period (e.g. 3 days), status changes to 'overdue'
      if (booking.paymentStatus === 'pending' && diffDays < -3) {
        newStatus = 'overdue';
        statusChanged = true;
        
        // Update booking in DB
        await Booking.findByIdAndUpdate(booking._id, { $set: { paymentStatus: 'overdue' } });
      }

      // Check if a reminder should be sent:
      // 1. If payment is pending and due date is approaching (within 3 days)
      // 2. If booking is overdue
      let shouldRemind = false;
      let reminderType = 'reminder';
      let message = '';

      if (newStatus === 'overdue') {
        shouldRemind = true;
        reminderType = 'overdue';
        message = `Dear ${name}, your rent payment for Slot ${booking.slotNumber} is OVERDUE. Original due date: ${endDate.toLocaleDateString()}. Please clear your balance of ₹${booking.totalAmount} immediately to avoid slot cancellation.`;
      } else if (newStatus === 'pending' && diffDays >= -3 && diffDays <= 3) {
        // Rent due soon or within grace period
        shouldRemind = true;
        reminderType = 'reminder';
        if (booking.paymentMethod === 'online') {
          message = `Dear ${name},\n\nYour parking rent payment is due.\n\nSlot Number: ${booking.slotNumber}\n\nAmount Due: ₹${booking.totalAmount}\n\nPlease make payment using the attached QR code (https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=aps@upi%26pn=AdvancedParkingSystem%26am=${booking.totalAmount}).\n\nThank you,\nAdvanced Parking System`;
        } else {
          message = `Dear ${name},\n\nYour parking rent payment for Slot ${booking.slotNumber} is due.\n\nAmount Due: ₹${booking.totalAmount}\n\nPlease visit the parking office and complete your cash payment within the grace period (2-3 days).\n\nThank you,\nAdvanced Parking System`;
        }
      }

      if (shouldRemind) {
        // Create simulated SMS and Email
        const channel = booking.paymentMethod === 'online' ? 'both' : 'sms';
        
        const newNotification = await Notification.create({
          userId: booking.userId,
          bookingId: booking.bookingId,
          message,
          type: reminderType,
          channel,
          status: 'sent'
        });

        // Print simulation to server console
        console.log(`\n======================================================`);
        console.log(`[SIMULATED NOTIFICATION SENT - DATED ${now.toISOString()}]`);
        console.log(`Type: ${reminderType.toUpperCase()}`);
        console.log(`Channel: ${channel.toUpperCase()}`);
        console.log(`Recipient: ${name} (${email} / ${booking.phoneNumber})`);
        console.log(`Message:\n${message}`);
        console.log(`======================================================\n`);

        notificationsCreated.push(newNotification);
      }
    }

    return notificationsCreated;
  } catch (error) {
    console.error('Error running reminder checks:', error);
    throw error;
  }
};

module.exports = runReminderChecks;
