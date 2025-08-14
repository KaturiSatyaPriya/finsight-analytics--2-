const { supabase } = require('../config/database');
const aiService = require('../services/aiService');

class ForecastController {
  // Generate new forecast
  async generateForecast(req, res) {
    try {
      const { forecast_type, months = 6 } = req.body;
      const userId = req.user.id;

      if (!forecast_type) {
        return res.status(400).json({
          success: false,
          error: 'Forecast type is required'
        });
      }

      // Get user's transaction history
      const { data: transactions, error: transactionError } = await supabase
        .from('transactions')
        .select('*')
        .eq('user_id', userId)
        .gte('date', new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0])
        .order('date', { ascending: true });

      if (transactionError) {
        throw transactionError;
      }

      if (transactions.length < 3) {
        return res.status(400).json({
          success: false,
          error: 'Insufficient transaction data for forecasting. Need at least 3 transactions.'
        });
      }

      // Generate forecast using AI service
      const forecast = await aiService.generateForecast(transactions, forecast_type, months);

      // Save forecast to database
      const { data: savedForecast, error: saveError } = await supabase
        .from('forecasts')
        .insert({
          user_id: userId,
          forecast_type,
          forecast_data: forecast.data,
          start_date: new Date().toISOString().split('T')[0],
          end_date: new Date(Date.now() + months * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          confidence_score: forecast.data.overall_confidence || 0.5
        })
        .select('*')
        .single();

      if (saveError) {
        throw saveError;
      }

      res.status(201).json({
        success: true,
        message: 'Forecast generated successfully',
        data: { forecast: savedForecast }
      });

    } catch (error) {
      console.error('Generate forecast error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to generate forecast'
      });
    }
  }

  // Get all forecasts for a user
  async getForecasts(req, res) {
    try {
      const userId = req.user.id;
      const { forecast_type, limit = 10 } = req.query;

      let query = supabase
        .from('forecasts')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (forecast_type) {
        query = query.eq('forecast_type', forecast_type);
      }

      if (limit) {
        query = query.limit(parseInt(limit));
      }

      const { data: forecasts, error } = await query;

      if (error) {
        throw error;
      }

      res.json({
        success: true,
        data: { forecasts }
      });

    } catch (error) {
      console.error('Get forecasts error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get forecasts'
      });
    }
  }

  // Get forecast by ID
  async getForecast(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      const { data: forecast, error } = await supabase
        .from('forecasts')
        .select('*')
        .eq('id', id)
        .eq('user_id', userId)
        .single();

      if (error || !forecast) {
        return res.status(404).json({
          success: false,
          error: 'Forecast not found'
        });
      }

      res.json({
        success: true,
        data: { forecast }
      });

    } catch (error) {
      console.error('Get forecast error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get forecast'
      });
    }
  }

  // Delete forecast
  async deleteForecast(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      // Check if forecast exists and belongs to user
      const { data: existingForecast, error: checkError } = await supabase
        .from('forecasts')
        .select('id')
        .eq('id', id)
        .eq('user_id', userId)
        .single();

      if (checkError || !existingForecast) {
        return res.status(404).json({
          success: false,
          error: 'Forecast not found'
        });
      }

      // Delete forecast
      const { error } = await supabase
        .from('forecasts')
        .delete()
        .eq('id', id);

      if (error) {
        throw error;
      }

      res.json({
        success: true,
        message: 'Forecast deleted successfully'
      });

    } catch (error) {
      console.error('Delete forecast error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to delete forecast'
      });
    }
  }

  // Get forecast insights
  async getForecastInsights(req, res) {
    try {
      const userId = req.user.id;
      const { months = 6 } = req.query;

      // Get latest forecasts
      const { data: forecasts, error } = await supabase
        .from('forecasts')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(5);

      if (error) {
        throw error;
      }

      if (forecasts.length === 0) {
        return res.json({
          success: true,
          data: { insights: [] }
        });
      }

      // Generate insights from forecasts
      const insights = [];
      const latestForecast = forecasts[0];

      if (latestForecast.forecast_data && latestForecast.forecast_data.forecast) {
        const forecastData = latestForecast.forecast_data.forecast;
        
        // Trend analysis
        if (forecastData.length >= 2) {
          const firstMonth = forecastData[0].amount;
          const lastMonth = forecastData[forecastData.length - 1].amount;
          const trend = lastMonth > firstMonth ? 'increasing' : 'decreasing';
          
          insights.push({
            type: 'trend',
            title: 'Spending Trend',
            description: `Your ${latestForecast.forecast_type} is ${trend} over the next ${months} months`,
            confidence: latestForecast.confidence_score,
            data: { trend, firstMonth, lastMonth }
          });
        }

        // Seasonal patterns
        if (latestForecast.forecast_data.seasonal_patterns) {
          insights.push({
            type: 'seasonal',
            title: 'Seasonal Patterns',
            description: latestForecast.forecast_data.seasonal_patterns,
            confidence: latestForecast.confidence_score
          });
        }

        // Risk factors
        if (latestForecast.forecast_data.risk_factors && latestForecast.forecast_data.risk_factors.length > 0) {
          insights.push({
            type: 'risk',
            title: 'Risk Factors',
            description: `Key risks: ${latestForecast.forecast_data.risk_factors.join(', ')}`,
            confidence: latestForecast.confidence_score,
            data: { riskFactors: latestForecast.forecast_data.risk_factors }
          });
        }
      }

      res.json({
        success: true,
        data: { insights }
      });

    } catch (error) {
      console.error('Get forecast insights error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get forecast insights'
      });
    }
  }
}

module.exports = new ForecastController();


