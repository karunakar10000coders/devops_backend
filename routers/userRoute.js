const express = require('express');
const router = express.Router();
const { getUsers } = require('../controllers/userController');

// GET request to fetch users
router.get('/', getUsers);

module.exports = router;
