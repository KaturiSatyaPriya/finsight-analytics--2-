const { createClient } = require('@supabase/supabase-js');

// Initialize Supabase client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase configuration. Please check your environment variables.');
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Database schema initialization
const initializeDatabase = async () => {
  try {
    console.log('🔧 Initializing database schema...');
    
    // Create users table
    const { error: usersError } = await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS users (
          id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
          email VARCHAR(255) UNIQUE NOT NULL,
          password_hash VARCHAR(255) NOT NULL,
          first_name VARCHAR(100),
          last_name VARCHAR(100),
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
      `
    });
    
    if (usersError) console.log('Users table already exists or error:', usersError.message);

    // Create transactions table
    const { error: transactionsError } = await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS transactions (
          id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
          user_id UUID REFERENCES users(id) ON DELETE CASCADE,
          amount DECIMAL(12,2) NOT NULL,
          description TEXT,
          category VARCHAR(100),
          transaction_type VARCHAR(20) CHECK (transaction_type IN ('income', 'expense')),
          date DATE NOT NULL,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
      `
    });
    
    if (transactionsError) console.log('Transactions table already exists or error:', transactionsError.message);

    // Create forecasts table
    const { error: forecastsError } = await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS forecasts (
          id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
          user_id UUID REFERENCES users(id) ON DELETE CASCADE,
          forecast_type VARCHAR(50) NOT NULL,
          forecast_data JSONB NOT NULL,
          start_date DATE NOT NULL,
          end_date DATE NOT NULL,
          confidence_score DECIMAL(3,2),
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
      `
    });
    
    if (forecastsError) console.log('Forecasts table already exists or error:', forecastsError.message);

    // Create anomalies table
    const { error: anomaliesError } = await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS anomalies (
          id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
          user_id UUID REFERENCES users(id) ON DELETE CASCADE,
          transaction_id UUID REFERENCES transactions(id) ON DELETE CASCADE,
          anomaly_type VARCHAR(50) NOT NULL,
          severity VARCHAR(20) CHECK (severity IN ('low', 'medium', 'high')),
          description TEXT,
          detected_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
          is_resolved BOOLEAN DEFAULT FALSE
        );
      `
    });
    
    if (anomaliesError) console.log('Anomalies table already exists or error:', anomaliesError.message);

    // Create indexes for better performance
    const { error: indexesError } = await supabase.rpc('exec_sql', {
      sql: `
        CREATE INDEX IF NOT EXISTS idx_transactions_user_date ON transactions(user_id, date);
        CREATE INDEX IF NOT EXISTS idx_transactions_category ON transactions(category);
        CREATE INDEX IF NOT EXISTS idx_forecasts_user_type ON forecasts(user_id, forecast_type);
        CREATE INDEX IF NOT EXISTS idx_anomalies_user_severity ON anomalies(user_id, severity);
      `
    });
    
    if (indexesError) console.log('Indexes already exist or error:', indexesError.message);

    console.log('✅ Database schema initialized successfully');
  } catch (error) {
    console.error('❌ Error initializing database schema:', error);
    throw error;
  }
};

// Connect to database
const connectDatabase = async () => {
  try {
    console.log('🔌 Connecting to Supabase...');
    
    // Test connection
    const { data, error } = await supabase.from('users').select('count').limit(1);
    
    if (error) {
      throw new Error(`Database connection failed: ${error.message}`);
    }
    
    console.log('✅ Successfully connected to Supabase');
    
    // Initialize schema
    await initializeDatabase();
    
  } catch (error) {
    console.error('❌ Database connection error:', error);
    throw error;
  }
};

module.exports = {
  supabase,
  connectDatabase,
  initializeDatabase
};


