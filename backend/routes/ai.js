const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const { authenticateToken } = require('../middleware/auth');

// All routes require authentication
router.use(authenticateToken);

// AI service routes
router.post('/categorize-expense', aiController.categorizeExpense);
router.post('/generate-forecast', aiController.generateForecast);
router.post('/detect-anomalies', aiController.detectAnomalies);
router.get('/status', aiController.getServiceStatus);

module.exports = router;

