const { supabase } = require('../config/database');
const aiService = require('../services/aiService');

class TransactionController {
  // Get all transactions for a user
  async getTransactions(req, res) {
    try {
      const { page = 1, limit = 50, category, type, startDate, endDate, sortBy = 'date', sortOrder = 'desc' } = req.query;
      const userId = req.user.id;

      // Build query
      let query = supabase
        .from('transactions')
        .select('*')
        .eq('user_id', userId);

      // Apply filters
      if (category) query = query.eq('category', category);
      if (type) query = query.eq('transaction_type', type);
      if (startDate) query = query.gte('date', startDate);
      if (endDate) query = query.lte('date', endDate);

      // Apply sorting
      query = query.order(sortBy, { ascending: sortOrder === 'asc' });

      // Apply pagination
      const offset = (page - 1) * limit;
      query = query.range(offset, offset + limit - 1);

      const { data: transactions, error, count } = await query;

      if (error) {
        throw error;
      }

      // Get total count for pagination
      const { count: totalCount } = await supabase
        .from('transactions')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId);

      res.json({
        success: true,
        data: {
          transactions,
          pagination: {
            page: parseInt(page),
            limit: parseInt(limit),
            total: totalCount,
            pages: Math.ceil(totalCount / limit)
          }
        }
      });

    } catch (error) {
      console.error('Get transactions error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get transactions'
      });
    }
  }

  // Get transaction by ID
  async getTransaction(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      const { data: transaction, error } = await supabase
        .from('transactions')
        .select('*')
        .eq('id', id)
        .eq('user_id', userId)
        .single();

      if (error || !transaction) {
        return res.status(404).json({
          success: false,
          error: 'Transaction not found'
        });
      }

      res.json({
        success: true,
        data: { transaction }
      });

    } catch (error) {
      console.error('Get transaction error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get transaction'
      });
    }
  }

  // Create new transaction
  async createTransaction(req, res) {
    try {
      const { amount, description, category, transaction_type, date } = req.body;
      const userId = req.user.id;

      // Validate required fields
      if (!amount || !description || !transaction_type || !date) {
        return res.status(400).json({
          success: false,
          error: 'Amount, description, transaction type, and date are required'
        });
      }

      // Validate transaction type
      if (!['income', 'expense'].includes(transaction_type)) {
        return res.status(400).json({
          success: false,
          error: 'Transaction type must be either "income" or "expense"'
        });
      }

      // Use AI to categorize if category is not provided
      let finalCategory = category;
      if (!category && transaction_type === 'expense') {
        const aiCategorization = await aiService.categorizeExpense(description, amount);
        finalCategory = aiCategorization.category;
      }

      // Create transaction
      const { data: newTransaction, error } = await supabase
        .from('transactions')
        .insert({
          user_id: userId,
          amount: parseFloat(amount),
          description,
          category: finalCategory,
          transaction_type,
          date
        })
        .select('*')
        .single();

      if (error) {
        throw error;
      }

      res.status(201).json({
        success: true,
        message: 'Transaction created successfully',
        data: { 
          transaction: newTransaction,
          ai_categorization: category ? null : {
            category: finalCategory,
            confidence: aiService.categorizeExpense(description, amount).confidence
          }
        }
      });

    } catch (error) {
      console.error('Create transaction error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to create transaction'
      });
    }
  }

  // Update transaction
  async updateTransaction(req, res) {
    try {
      const { id } = req.params;
      const { amount, description, category, transaction_type, date } = req.body;
      const userId = req.user.id;

      // Check if transaction exists and belongs to user
      const { data: existingTransaction, error: checkError } = await supabase
        .from('transactions')
        .select('*')
        .eq('id', id)
        .eq('user_id', userId)
        .single();

      if (checkError || !existingTransaction) {
        return res.status(404).json({
          success: false,
          error: 'Transaction not found'
        });
      }

      // Prepare update data
      const updateData = {};
      if (amount !== undefined) updateData.amount = parseFloat(amount);
      if (description !== undefined) updateData.description = description;
      if (category !== undefined) updateData.category = category;
      if (transaction_type !== undefined) updateData.transaction_type = transaction_type;
      if (date !== undefined) updateData.date = date;
      updateData.updated_at = new Date().toISOString();

      // Update transaction
      const { data: updatedTransaction, error } = await supabase
        .from('transactions')
        .update(updateData)
        .eq('id', id)
        .select('*')
        .single();

      if (error) {
        throw error;
      }

      res.json({
        success: true,
        message: 'Transaction updated successfully',
        data: { transaction: updatedTransaction }
      });

    } catch (error) {
      console.error('Update transaction error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to update transaction'
      });
    }
  }

  // Delete transaction
  async deleteTransaction(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      // Check if transaction exists and belongs to user
      const { data: existingTransaction, error: checkError } = await supabase
        .from('transactions')
        .select('id')
        .eq('id', id)
        .eq('user_id', userId)
        .single();

      if (checkError || !existingTransaction) {
        return res.status(404).json({
          success: false,
          error: 'Transaction not found'
        });
      }

      // Delete transaction
      const { error } = await supabase
        .from('transactions')
        .delete()
        .eq('id', id);

      if (error) {
        throw error;
      }

      res.json({
        success: true,
        message: 'Transaction deleted successfully'
      });

    } catch (error) {
      console.error('Delete transaction error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to delete transaction'
      });
    }
  }

  // Get transaction statistics
  async getTransactionStats(req, res) {
    try {
      const userId = req.user.id;
      const { startDate, endDate } = req.query;

      let query = supabase
        .from('transactions')
        .select('amount, category, transaction_type, date')
        .eq('user_id', userId);

      if (startDate) query = query.gte('date', startDate);
      if (endDate) query = query.lte('date', endDate);

      const { data: transactions, error } = await query;

      if (error) {
        throw error;
      }

      // Calculate statistics
      const stats = {
        total_transactions: transactions.length,
        total_income: 0,
        total_expenses: 0,
        net_amount: 0,
        category_breakdown: {},
        monthly_totals: {}
      };

      transactions.forEach(transaction => {
        const amount = parseFloat(transaction.amount);
        const month = transaction.date.substring(0, 7); // YYYY-MM

        if (transaction.transaction_type === 'income') {
          stats.total_income += amount;
        } else {
          stats.total_expenses += amount;
        }

        // Category breakdown
        if (transaction.category) {
          if (!stats.category_breakdown[transaction.category]) {
            stats.category_breakdown[transaction.category] = 0;
          }
          stats.category_breakdown[transaction.category] += amount;
        }

        // Monthly totals
        if (!stats.monthly_totals[month]) {
          stats.monthly_totals[month] = { income: 0, expenses: 0 };
        }
        if (transaction.transaction_type === 'income') {
          stats.monthly_totals[month].income += amount;
        } else {
          stats.monthly_totals[month].expenses += amount;
        }
      });

      stats.net_amount = stats.total_income - stats.total_expenses;

      res.json({
        success: true,
        data: { stats }
      });

    } catch (error) {
      console.error('Get transaction stats error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get transaction statistics'
      });
    }
  }

  // Bulk import transactions (CSV)
  async bulkImportTransactions(req, res) {
    try {
      const { transactions } = req.body;
      const userId = req.user.id;

      if (!Array.isArray(transactions) || transactions.length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Transactions array is required'
        });
      }

      const processedTransactions = [];
      const errors = [];

      for (let i = 0; i < transactions.length; i++) {
        const transaction = transactions[i];
        try {
          // Validate transaction
          if (!transaction.amount || !transaction.description || !transaction.date) {
            errors.push({ row: i + 1, error: 'Missing required fields' });
            continue;
          }

          // Use AI categorization if category is not provided
          let category = transaction.category;
          if (!category && transaction.transaction_type === 'expense') {
            const aiCategorization = await aiService.categorizeExpense(
              transaction.description, 
              transaction.amount
            );
            category = aiCategorization.category;
          }

          // Insert transaction
          const { data: newTransaction, error: insertError } = await supabase
            .from('transactions')
            .insert({
              user_id: userId,
              amount: parseFloat(transaction.amount),
              description: transaction.description,
              category: category,
              transaction_type: transaction.transaction_type || 'expense',
              date: transaction.date
            })
            .select('*')
            .single();

          if (insertError) {
            errors.push({ row: i + 1, error: insertError.message });
          } else {
            processedTransactions.push(newTransaction);
          }

        } catch (error) {
          errors.push({ row: i + 1, error: error.message });
        }
      }

      res.json({
        success: true,
        message: `Imported ${processedTransactions.length} transactions`,
        data: {
          imported: processedTransactions.length,
          total: transactions.length,
          errors: errors.length > 0 ? errors : null
        }
      });

    } catch (error) {
      console.error('Bulk import error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to import transactions'
      });
    }
  }
}

module.exports = new TransactionController();


