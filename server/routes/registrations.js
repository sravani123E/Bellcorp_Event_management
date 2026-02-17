const express = require('express')
const router = express.Router()
const { protect } = require('../middleware/auth')
const { getUserRegistrations } = require('../controllers/registrationController')

router.get('/', protect, getUserRegistrations)

module.exports = router
