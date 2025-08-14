#!/usr/bin/env node

const { supabase } = require('../config/database');
const bcrypt = require('bcryptjs');

console.log('🚀 Setting up Finsight Analytics Backend...');

async function setupDatabase() {
  try {
    console.log('📊 Creating sample data...');

    // Create sample user
    const passwordHash = await bcrypt.hash('password123', 12);
    const { data: user, error: userError } = await supabase
      .from('users')
      .insert({
        email: 'demo@finsight.com',
        password_hash: passwordHash,
        first_name: 'Demo',
        last_name: 'User'
      })
      .select('id, email')
      .single();

    if (userError) {
      console.log('User already exists or error:', userError.message);
    } else {
      console.log('✅ Created demo user:', user.email);
    }

    // Create sample transactions
    const sampleTransactions = [
      {
        user_id: user?.id || 'demo-user-id',
        amount: 45.99,
        description: 'Grocery shopping at Walmart',
        category: 'Food & Dining',
        transaction_type: 'expense',
        date: '2024-01-15'
      },
      {
        user_id: user?.id || 'demo-user-id',
        amount: 25.50,
        description: 'Uber ride to work',
        category: 'Transportation',
        transaction_type: 'expense',
        date: '2024-01-15'
      },
      {
        user_id: user?.id || 'demo-user-id',
        amount: 1200.00,
        description: 'Salary deposit',
        category: 'Income',
        transaction_type: 'income',
        date: '2024-01-01'
      },
      {
        user_id: user?.id || 'demo-user-id',
        amount: 89.99,
        description: 'Netflix subscription',
        category: 'Entertainment',
        transaction_type: 'expense',
        date: '2024-01-10'
      },
      {
        user_id: user?.id || 'demo-user-id',
        amount: 150.00,
        description: 'Electricity bill',
        category: 'Utilities',
        transaction_type: 'expense',
        date: '2024-01-05'
      }
    ];

    for (const transaction of sampleTransactions) {
      const { error: transError } = await supabase
        .from('transactions')
        .insert(transaction);

      if (transError) {
        console.log('Transaction error:', transError.message);
      }
    }

    console.log('✅ Created sample transactions');

    console.log('\n🎉 Setup completed successfully!');
    console.log('\n📋 Next steps:');
    console.log('1. Copy env.example to .env and fill in your API keys');
    console.log('2. Run: npm run dev');
    console.log('3. Test the API endpoints');
    console.log('\n🔗 API Documentation: http://localhost:5000/health');

  } catch (error) {
    console.error('❌ Setup failed:', error);
    process.exit(1);
  }
}

// Run setup if this file is executed directly
if (require.main === module) {
  setupDatabase();
}

module.exports = { setupDatabase };
