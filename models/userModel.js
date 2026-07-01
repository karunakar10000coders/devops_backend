const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

// Explicitly pass 'users' as the third argument to map to the correct collection
const User = mongoose.model('User', userSchema, 'users');

module.exports = User;
