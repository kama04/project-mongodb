const express = require('express');
const isAuthenticated = require('../middleware/isAuthenticated');
const { getProtectedData } = require('../controllers/protected.controller');

const router = express.Router();

router.get('/', isAuthenticated, getProtectedData);

module.exports = router;
