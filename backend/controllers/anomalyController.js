const { supabase } = require('../config/database');
const aiService = require('../services/aiService');

class AnomalyController {
  // Detect anomalies in transactions
  async detectAnomalies(req, res) {
    try {
      const userId = req.user.id;
      const { sensitivity = 0.1 } = req.query;

      // Get user's recent transactions
      const { data: transactions, error: transactionError } = await supabase
        .from('transactions')
        .select('*')
        .eq('user_id', userId)
        .gte('date', new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0])
        .order('date', { ascending: true });

      if (transactionError) {
        throw transactionError;
      }

      if (transactions.length < 3) {
        return res.status(400).json({
          success: false,
          error: 'Insufficient transaction data for anomaly detection'
        });
      }

      // Detect anomalies using AI service
      const anomalies = await aiService.detectAnomalies(transactions, parseFloat(sensitivity));

      // Save detected anomalies to database
      const savedAnomalies = [];
      for (const anomaly of anomalies) {
        const { data: savedAnomaly, error: saveError } = await supabase
          .from('anomalies')
          .insert({
            user_id: userId,
            transaction_id: anomaly.transaction_id,
            anomaly_type: anomaly.anomaly_type,
            severity: anomaly.severity,
            description: anomaly.description
          })
          .select('*')
          .single();

        if (!saveError) {
          savedAnomalies.push(savedAnomaly);
        }
      }

      res.json({
        success: true,
        message: `Detected ${anomalies.length} anomalies`,
        data: { 
          anomalies: savedAnomalies,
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

  // Get all anomalies for a user
  async getAnomalies(req, res) {
    try {
      const userId = req.user.id;
      const { severity, resolved, limit = 50 } = req.query;

      let query = supabase
        .from('anomalies')
        .select(`
          *,
          transactions (
            id,
            amount,
            description,
            category,
            date
          )
        `)
        .eq('user_id', userId)
        .order('detected_at', { ascending: false });

      if (severity) {
        query = query.eq('severity', severity);
      }

      if (resolved !== undefined) {
        query = query.eq('is_resolved', resolved === 'true');
      }

      if (limit) {
        query = query.limit(parseInt(limit));
      }

      const { data: anomalies, error } = await query;

      if (error) {
        throw error;
      }

      res.json({
        success: true,
        data: { anomalies }
      });

    } catch (error) {
      console.error('Get anomalies error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get anomalies'
      });
    }
  }

  // Get anomaly by ID
  async getAnomaly(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      const { data: anomaly, error } = await supabase
        .from('anomalies')
        .select(`
          *,
          transactions (
            id,
            amount,
            description,
            category,
            date
          )
        `)
        .eq('id', id)
        .eq('user_id', userId)
        .single();

      if (error || !anomaly) {
        return res.status(404).json({
          success: false,
          error: 'Anomaly not found'
        });
      }

      res.json({
        success: true,
        data: { anomaly }
      });

    } catch (error) {
      console.error('Get anomaly error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get anomaly'
      });
    }
  }

  // Mark anomaly as resolved
  async resolveAnomaly(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      // Check if anomaly exists and belongs to user
      const { data: existingAnomaly, error: checkError } = await supabase
        .from('anomalies')
        .select('id')
        .eq('id', id)
        .eq('user_id', userId)
        .single();

      if (checkError || !existingAnomaly) {
        return res.status(404).json({
          success: false,
          error: 'Anomaly not found'
        });
      }

      // Update anomaly
      const { data: updatedAnomaly, error } = await supabase
        .from('anomalies')
        .update({
          is_resolved: true
        })
        .eq('id', id)
        .select('*')
        .single();

      if (error) {
        throw error;
      }

      res.json({
        success: true,
        message: 'Anomaly marked as resolved',
        data: { anomaly: updatedAnomaly }
      });

    } catch (error) {
      console.error('Resolve anomaly error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to resolve anomaly'
      });
    }
  }

  // Get anomaly statistics
  async getAnomalyStats(req, res) {
    try {
      const userId = req.user.id;
      const { days = 30 } = req.query;

      const startDate = new Date(Date.now() - parseInt(days) * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

      // Get anomalies in date range
      const { data: anomalies, error } = await supabase
        .from('anomalies')
        .select('severity, is_resolved, detected_at')
        .eq('user_id', userId)
        .gte('detected_at', startDate);

      if (error) {
        throw error;
      }

      // Calculate statistics
      const stats = {
        total_anomalies: anomalies.length,
        resolved: anomalies.filter(a => a.is_resolved).length,
        unresolved: anomalies.filter(a => !a.is_resolved).length,
        by_severity: {
          high: anomalies.filter(a => a.severity === 'high').length,
          medium: anomalies.filter(a => a.severity === 'medium').length,
          low: anomalies.filter(a => a.severity === 'low').length
        },
        resolution_rate: anomalies.length > 0 ? (anomalies.filter(a => a.is_resolved).length / anomalies.length) * 100 : 0
      };

      res.json({
        success: true,
        data: { stats }
      });

    } catch (error) {
      console.error('Get anomaly stats error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get anomaly statistics'
      });
    }
  }
}

module.exports = new AnomalyController();

