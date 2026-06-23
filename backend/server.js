const express = require('express');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const connectDB = require('./config/db');
const User = require('./models/User');
const Slot = require('./models/Slot');

const app = express();

// Initialize Database
connectDB().then(() => {
  // Run Database Seeding
  seedDatabase();
});

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/slots', require('./routes/slots'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/payments', require('./routes/payments'));
app.use('/api/admin', require('./routes/admin'));

// Simulated cron job for reminders - run every 12 hours
const runReminderChecks = require('./services/reminders');
setInterval(() => {
  console.log('Running automatic scheduled reminder checks...');
  runReminderChecks().catch(err => console.error('Scheduled reminder error:', err));
}, 12 * 60 * 60 * 1000); // 12 hours

// Serve static assets in production (or when frontend is built)
const frontendBuildPath = path.join(__dirname, '..', 'frontend', 'dist');
app.use(express.static(frontendBuildPath));

app.get('*', (req, res, next) => {
  // If request is API, pass through
  if (req.url.startsWith('/api')) {
    return next();
  }
  res.sendFile(path.join(frontendBuildPath, 'index.html'), (err) => {
    if (err) {
      // Fallback if frontend is not built yet
      res.status(200).send('Advanced Parking System Backend Running! (Build the frontend to load the client app)');
    }
  });
});

// Database Seeding Logic
async function seedDatabase() {
  try {
    // 1. Seed Admin
    const adminExists = await User.findOne({ role: 'admin' });
    if (!adminExists) {
      console.log('Seeding default Admin user...');
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await User.create({
        name: 'System Admin',
        email: 'admin@aps.com',
        password: hashedPassword,
        role: 'admin'
      });
      console.log('Default admin seeded: admin@aps.com / admin123');
    }

    // 2. Seed Slots
    const slotCount = await Slot.countDocuments();
    if (slotCount === 0) {
      console.log('Seeding 40 parking slots (L1-L20, R1-R20)...');
      
      // Left side L1 to L20
      for (let i = 1; i <= 20; i++) {
        await Slot.create({
          slotNumber: `L${i}`,
          status: 'available',
          price: 0,
          type: 'none'
        });
      }
      // Right side R1 to R20
      for (let i = 1; i <= 20; i++) {
        await Slot.create({
          slotNumber: `R${i}`,
          status: 'available',
          price: 0,
          type: 'none'
        });
      }
      console.log('Seeding slots completed.');
    }
  } catch (error) {
    console.error('Database seeding failed:', error);
  }
}

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Open API status check at http://localhost:${PORT}/api/slots`);
});
