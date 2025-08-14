const aiService = require('../services/aiService');

class AIController {
  // Categorize expense using AI
  async categorizeExpense(req, res) {
    try {
      const { description, amount } = req.body;

      if (!description || !amount) {
        return res.status(400).json({
          success: false,
          error: 'Description and amount are required'
        });
      }

      const categorization = await aiService.categorizeExpense(description, parseFloat(amount));

      res.json({
        success: true,
        data: { categorization }
      });

    } catch (error) {
      console.error('Categorize expense error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to categorize expense'
      });
    }
  }

  // Generate forecast using AI
  async generateForecast(req, res) {
    try {
      const { transactions, forecast_type = 'expense', months = 6 } = req.body;

      if (!transactions || !Array.isArray(transactions)) {
        return res.status(400).json({
          success: false,
          error: 'Transactions array is required'
        });
      }

      if (transactions.length < 3) {
        return res.status(400).json({
          success: false,
          error: 'At least 3 transactions are required for forecasting'
        });
      }

      const forecast = await aiService.generateForecast(transactions, forecast_type, parseInt(months));

      res.json({
        success: true,
        data: { forecast }
      });

    } catch (error) {
      console.error('Generate forecast error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to generate forecast'
      });
    }
  }

  // Detect anomalies using AI
  async detectAnomalies(req, res) {
    try {
      const { transactions, sensitivity = 0.1 } = req.body;

      if (!transactions || !Array.isArray(transactions)) {
        return res.status(400).json({
          success: false,
          error: 'Transactions array is required'
        });
      }

      if (transactions.length < 3) {
        return res.status(400).json({
          success: false,
          error: 'At least 3 transactions are required for anomaly detection'
        });
      }

      const anomalies = await aiService.detectAnomalies(transactions, parseFloat(sensitivity));

      res.json({
        success: true,
        data: { 
          anomalies,
          total_detected: anomalies.length
        }
      });

    } catch (error) {
      console.error('Detect anomalies error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to detect anomalies'
      });
    }
  }

  // Get AI service status
  async getServiceStatus(req, res) {
    try {
      const status = {
        huggingface: !!process.env.HUGGINGFACE_API_KEY,
        openai: !!process.env.OPENAI_API_KEY,
        services: {
          expense_categorization: !!process.env.HUGGINGFACE_API_KEY,
          forecasting: !!process.env.OPENAI_API_KEY,
          anomaly_detection: true // Always available (statistical fallback)
        }
      };

      res.json({
        success: true,
        data: { status }
      });

    } catch (error) {
      console.error('Get service status error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get service status'
      });
    }
  }
}

module.exports = new AIController();

