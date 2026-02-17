const Event = require('../models/Event');
const Registration = require('../models/Registration');

// GET /api/events?search=&category=&location=
exports.getEvents = async (req, res) => {
  try {
    const { search, category, location, page = 1, limit = 20 } = req.query;
    const query = {};
    if (search) query.name = { $regex: search, $options: 'i' };
    if (category) query.category = category;
    if (location) query.location = location;

    const skip = (Math.max(1, page) - 1) * Math.max(1, limit);
    const events = await Event.find(query).sort({ datetime: 1 }).skip(skip).limit(Number(limit));

    // attach availableSeats by counting registrations
    const eventsWithSeats = await Promise.all(events.map(async (ev) => {
      const regCount = await Registration.countDocuments({ event: ev._id });
      const availableSeats = Math.max(0, ev.capacity - regCount);
      return { ...ev.toObject(), availableSeats };
    }));

    res.json(eventsWithSeats);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getEventById = async (req, res) => {
  try {
    const ev = await Event.findById(req.params.id);
    if (!ev) return res.status(404).json({ message: 'Event not found' });
    const regCount = await Registration.countDocuments({ event: ev._id });
    const availableSeats = Math.max(0, ev.capacity - regCount);
    res.json({ ...ev.toObject(), availableSeats });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.registerEvent = async (req, res) => {
  try {
    const eventId = req.params.id;
    const userId = req.user._id;

    const ev = await Event.findById(eventId);
    if (!ev) return res.status(404).json({ message: 'Event not found' });

    const regCount = await Registration.countDocuments({ event: ev._id });
    if (regCount >= ev.capacity) return res.status(400).json({ message: 'Event is full' });

    // prevent duplicate registration via unique index, but check first
    const existing = await Registration.findOne({ event: eventId, user: userId });
    if (existing) return res.status(400).json({ message: 'Already registered' });

    const registration = await Registration.create({ event: eventId, user: userId });
    res.status(201).json({ message: 'Registered', registrationId: registration._id });
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: 'Already registered' });
    res.status(500).json({ message: 'Server error' });
  }
};

exports.cancelRegistration = async (req, res) => {
  try {
    const eventId = req.params.id;
    const userId = req.user._id;
    const removed = await Registration.findOneAndDelete({ event: eventId, user: userId });
    if (!removed) return res.status(404).json({ message: 'Registration not found' });
    res.json({ message: 'Registration cancelled' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
