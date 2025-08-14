const axios = require('axios');
const moment = require('moment');

class AIService {
  constructor() {
    this.huggingfaceApiKey = process.env.HUGGINGFACE_API_KEY;
    this.openaiApiKey = process.env.OPENAI_API_KEY;
  }

  async categorizeExpense(description, amount) {
    try {
      if (!this.huggingfaceApiKey) {
        return this.fallbackCategorization(description, amount);
      }

      const response = await axios.post(
        'https://api-inference.huggingface.co/models/facebook/bart-large-mnli',
        {
          inputs: description,
          parameters: {
            candidate_labels: [
              'Food & Dining', 'Transportation', 'Shopping', 'Entertainment',
              'Healthcare', 'Utilities', 'Housing', 'Education', 'Travel', 'Other'
            ]
          }
        },
        {
          headers: {
            'Authorization': `Bearer ${this.huggingfaceApiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const { labels, scores } = response.data;
      const bestMatch = labels[scores.indexOf(Math.max(...scores))];
      const confidence = Math.max(...scores);

      return {
        category: bestMatch,
        confidence: confidence,
        alternatives: labels.slice(0, 3).map((label, index) => ({
          label,
          score: scores[index]
        }))
      };
    } catch (error) {
      return this.fallbackCategorization(description, amount);
    }
  }

  fallbackCategorization(description, amount) {
    const desc = description.toLowerCase();
    
    if (desc.includes('food') || desc.includes('restaurant')) return { category: 'Food & Dining', confidence: 0.8 };
    if (desc.includes('uber') || desc.includes('gas')) return { category: 'Transportation', confidence: 0.8 };
    if (desc.includes('amazon') || desc.includes('walmart')) return { category: 'Shopping', confidence: 0.7 };
    if (desc.includes('netflix') || desc.includes('movie')) return { category: 'Entertainment', confidence: 0.8 };
    if (desc.includes('doctor') || desc.includes('pharmacy')) return { category: 'Healthcare', confidence: 0.9 };
    if (desc.includes('electricity') || desc.includes('water')) return { category: 'Utilities', confidence: 0.9 };
    if (desc.includes('rent') || desc.includes('mortgage')) return { category: 'Housing', confidence: 0.9 };
    
    return { category: 'Other', confidence: 0.5 };
  }

  async generateForecast(transactions, forecastType = 'expense', months = 6) {
    try {
      if (!this.openaiApiKey) {
        return this.fallbackForecasting(transactions, forecastType, months);
      }

      const monthlyData = this.aggregateMonthlyData(transactions);
      
      const prompt = `Analyze monthly financial data and provide a ${forecastType} forecast for the next ${months} months. Historical data: ${JSON.stringify(monthlyData)}`;

      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-3.5-turbo',
          messages: [
            { role: 'system', content: 'You are a financial analyst expert.' },
            { role: 'user', content: prompt }
          ],
          temperature: 0.3,
          max_tokens: 1000
        },
        {
          headers: {
            'Authorization': `Bearer ${this.openaiApiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const forecastData = JSON.parse(response.data.choices[0].message.content);
      
      return {
        type: forecastType,
        data: forecastData,
        generated_at: new Date().toISOString()
      };

    } catch (error) {
      return this.fallbackForecasting(transactions, forecastType, months);
    }
  }

  fallbackForecasting(transactions, forecastType, months) {
    const monthlyData = this.aggregateMonthlyData(transactions);
    const amounts = Object.values(monthlyData);
    
    if (amounts.length === 0) {
      return {
        type: forecastType,
        data: { forecast: [], factors: ['Insufficient data'], overall_confidence: 0.1 },
        generated_at: new Date().toISOString()
      };
    }

    const mean = amounts.reduce((sum, val) => sum + val, 0) / amounts.length;
    const stdDev = Math.sqrt(amounts.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / amounts.length);

    const forecast = [];
    const startDate = moment().add(1, 'month');
    
    for (let i = 0; i < months; i++) {
      const month = startDate.clone().add(i, 'months').format('YYYY-MM');
      const randomVariation = (Math.random() - 0.5) * 2 * stdDev;
      const forecastAmount = Math.max(0, mean + randomVariation);
      
      forecast.push({
        month,
        amount: Math.round(forecastAmount * 100) / 100,
        confidence: Math.max(0.1, 1 - (i * 0.1))
      });
    }

    return {
      type: forecastType,
      data: {
        forecast,
        factors: ['Historical average', 'Statistical variation'],
        overall_confidence: 0.6
      },
      generated_at: new Date().toISOString()
    };
  }

  async detectAnomalies(transactions, sensitivity = 0.1) {
    try {
      const anomalies = [];
      const amounts = transactions.map(t => Math.abs(t.amount));
      
      if (amounts.length < 3) return anomalies;

      const mean = amounts.reduce((sum, val) => sum + val, 0) / amounts.length;
      const stdDev = Math.sqrt(amounts.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / amounts.length);
      
      const upperThreshold = mean + (3 * stdDev);
      const moderateThreshold = mean + (2 * stdDev);

      transactions.forEach((transaction) => {
        const amount = Math.abs(transaction.amount);
        let severity = null;
        let description = '';

        if (amount > upperThreshold) {
          severity = 'high';
          description = `Extreme amount deviation: ${amount}`;
        } else if (amount > moderateThreshold) {
          severity = 'medium';
          description = `Moderate amount deviation: ${amount}`;
        }

        if (severity) {
          anomalies.push({
            transaction_id: transaction.id,
            anomaly_type: 'amount_deviation',
            severity,
            description,
            amount
          });
        }
      });

      return anomalies;

    } catch (error) {
      return [];
    }
  }

  aggregateMonthlyData(transactions) {
    const monthlyData = {};
    transactions.forEach(transaction => {
      const month = moment(transaction.date).format('YYYY-MM');
      if (!monthlyData[month]) monthlyData[month] = 0;
      monthlyData[month] += Math.abs(transaction.amount);
    });
    return monthlyData;
  }
}

module.exports = new AIService();
