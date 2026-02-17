const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  name: { type: String, required: true },
  organizer: { type: String, required: true },
  location: { type: String, required: true },
  datetime: { type: Date, required: true },
  description: { type: String },
  capacity: { type: Number, default: 0 },
  category: { type: String },
  createdAt: { type: Date, default: Date.now },
}, { toJSON: { virtuals: true }, toObject: { virtuals: true } });

// virtual to compute available seats via registrations count will be handled in controller

module.exports = mongoose.model('Event', eventSchema);
