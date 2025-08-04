const express = require('express')
const router = express.Router()
const { signup, login, getMe } = require('../ctrl/authCtrl')
const { verifyToken } = require('../middlewares/middlewares')

router.post('/signup', signup)
router.post('/login', login)
router.get('/me', verifyToken, getMe)

module.exports = router
