const express = require('express');
const router = express.Router();
const forecastController = require('../controllers/forecastController');
const { authenticateToken } = require('../middleware/auth');

// All routes require authentication
router.use(authenticateToken);

// Forecast operations
router.post('/generate', forecastController.generateForecast);
router.get('/', forecastController.getForecasts);
router.get('/insights', forecastController.getForecastInsights);
router.get('/:id', forecastController.getForecast);
router.delete('/:id', forecastController.deleteForecast);

module.exports = router;

