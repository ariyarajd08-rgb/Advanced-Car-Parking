const createModel = require('./modelHelper');

const userSchemaDef = {
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String }, // optional for Google login
  role: { type: String, enum: ['customer', 'admin'], default: 'customer' },
  googleId: { type: String },
  createdAt: { type: Date, default: Date.now }
};

const User = createModel('User', userSchemaDef);

module.exports = User;
