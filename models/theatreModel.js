const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema({
  street1: String,
  street2: String,
  city: String,
  state: String,
  zipcode: String
}, { _id: false });

const geoSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['Point'],
    default: 'Point'
  },
  coordinates: {
    type: [Number], // [longitude, latitude]
    required: true
  }
}, { _id: false });

const locationSchema = new mongoose.Schema({
  address: addressSchema,
  geo: geoSchema
}, { _id: false });

const theatreSchema = new mongoose.Schema({
  theaterId: {
    type: Number,
    required: true,
    unique: true
  },
  location: locationSchema
}, {
  timestamps: true
});

// Explicitly pass 'theaters' as the third argument to map to the correct collection
const Theatre = mongoose.model('Theatre', theatreSchema, 'theaters');

module.exports = Theatre;
