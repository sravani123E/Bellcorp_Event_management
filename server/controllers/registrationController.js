const Registration = require('../models/Registration')

exports.getUserRegistrations = async (req, res) => {
  try {
    const regs = await Registration.find({ user: req.user._id }).populate('event')
    res.json(regs)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
}
