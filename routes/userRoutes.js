const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/userController');

/**
 * POST /api/users/register
 * body: { name, email, password }
 */
router.post('/register', register);

/**
 * POST /api/users/login
 * body: { email, password }
 */
router.post('/login', login);

module.exports = router;
