const express = require('express');
const router = express.Router();
const anomalyController = require('../controllers/anomalyController');
const { authenticateToken } = require('../middleware/auth');

// All routes require authentication
router.use(authenticateToken);

// Anomaly operations
router.post('/detect', anomalyController.detectAnomalies);
router.get('/', anomalyController.getAnomalies);
router.get('/stats', anomalyController.getAnomalyStats);
router.get('/:id', anomalyController.getAnomaly);
router.put('/:id/resolve', anomalyController.resolveAnomaly);

module.exports = router;

