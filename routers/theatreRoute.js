const express = require('express');
const router = express.Router();
const { getTheatres } = require('../controllers/theatreController');

// GET request to fetch theatres
router.get('/', getTheatres);

module.exports = router;
