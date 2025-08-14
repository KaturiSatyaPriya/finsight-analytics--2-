# Finsight Analytics Backend

A complete Node.js + Express backend for financial analytics with AI-powered services including expense categorization, forecasting, and anomaly detection.

## Features

- 🔐 **Authentication & Authorization** - JWT-based user management
- 💰 **Transaction Management** - CRUD operations for financial transactions
- 🤖 **AI Services** - Expense categorization, forecasting, and anomaly detection
- 📊 **Analytics** - Transaction statistics and insights
- 🚨 **Anomaly Detection** - AI-powered financial anomaly identification
- 🔮 **Forecasting** - Predictive financial modeling
- 🗄️ **Database** - Supabase/PostgreSQL integration

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: Supabase (PostgreSQL)
- **Authentication**: JWT + bcrypt
- **AI Services**: Hugging Face, OpenAI
- **Security**: Helmet, CORS, Rate Limiting

## Prerequisites

- Node.js 16+ 
- npm or yarn
- Supabase account and project
- Hugging Face API key (optional)
- OpenAI API key (optional)

## Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd finsight-analytics-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp env.example .env
   ```
   
   Fill in your environment variables:
   ```env
   # Server Configuration
   PORT=5000
   NODE_ENV=development
   
   # Supabase Configuration
   SUPABASE_URL=your_supabase_project_url
   SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   
   # AI Services Configuration
   HUGGINGFACE_API_KEY=your_huggingface_api_key
   OPENAI_API_KEY=your_openai_api_key
   
   # JWT Configuration
   JWT_SECRET=your_jwt_secret_key_here
   JWT_EXPIRES_IN=7d
   ```

4. **Start the server**
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/change-password` - Change password

### Transactions
- `GET /api/transactions` - Get all transactions
- `GET /api/transactions/:id` - Get transaction by ID
- `POST /api/transactions` - Create new transaction
- `PUT /api/transactions/:id` - Update transaction
- `DELETE /api/transactions/:id` - Delete transaction
- `GET /api/transactions/stats` - Get transaction statistics
- `POST /api/transactions/bulk-import` - Bulk import transactions

### Forecasts
- `POST /api/forecasts/generate` - Generate new forecast
- `GET /api/forecasts` - Get all forecasts
- `GET /api/forecasts/:id` - Get forecast by ID
- `DELETE /api/forecasts/:id` - Delete forecast
- `GET /api/forecasts/insights` - Get forecast insights

### Anomalies
- `POST /api/anomalies/detect` - Detect anomalies
- `GET /api/anomalies` - Get all anomalies
- `GET /api/anomalies/:id` - Get anomaly by ID
- `PUT /api/anomalies/:id/resolve` - Mark anomaly as resolved
- `GET /api/anomalies/stats` - Get anomaly statistics

### AI Services
- `POST /api/ai/categorize-expense` - Categorize expense using AI
- `POST /api/ai/generate-forecast` - Generate forecast using AI
- `POST /api/ai/detect-anomalies` - Detect anomalies using AI
- `GET /api/ai/status` - Get AI service status

## Sample API Calls

### 1. User Registration
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securepassword123",
    "first_name": "John",
    "last_name": "Doe"
  }'
```

### 2. User Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securepassword123"
  }'
```

### 3. Create Transaction
```bash
curl -X POST http://localhost:5000/api/transactions \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 45.99,
    "description": "Grocery shopping at Walmart",
    "transaction_type": "expense",
    "date": "2024-01-15"
  }'
```

### 4. Generate Forecast
```bash
curl -X POST http://localhost:5000/api/forecasts/generate \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "forecast_type": "expense",
    "months": 6
  }'
```

### 5. Detect Anomalies
```bash
curl -X POST http://localhost:5000/api/anomalies/detect \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "sensitivity": 0.1
  }'
```

### 6. AI Expense Categorization
```bash
curl -X POST http://localhost:5000/api/ai/categorize-expense \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Uber ride to airport",
    "amount": 35.50
  }'
```

## Frontend Integration

### React/Next.js Example
```javascript
// API client setup
const API_BASE = 'http://localhost:5000/api';

// Authentication
const login = async (email, password) => {
  const response = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return response.json();
};

// Get transactions
const getTransactions = async (token) => {
  const response = await fetch(`${API_BASE}/transactions`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  return response.json();
};

// Create transaction
const createTransaction = async (token, transactionData) => {
  const response = await fetch(`${API_BASE}/transactions`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(transactionData)
  });
  return response.json();
};
```

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Transactions Table
```sql
CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  amount DECIMAL(12,2) NOT NULL,
  description TEXT,
  category VARCHAR(100),
  transaction_type VARCHAR(20) CHECK (transaction_type IN ('income', 'expense')),
  date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Forecasts Table
```sql
CREATE TABLE forecasts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  forecast_type VARCHAR(50) NOT NULL,
  forecast_data JSONB NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  confidence_score DECIMAL(3,2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Anomalies Table
```sql
CREATE TABLE anomalies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  transaction_id UUID REFERENCES transactions(id) ON DELETE CASCADE,
  anomaly_type VARCHAR(50) NOT NULL,
  severity VARCHAR(20) CHECK (severity IN ('low', 'medium', 'high')),
  description TEXT,
  detected_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_resolved BOOLEAN DEFAULT FALSE
);
```

## AI Services

### 1. Expense Categorization (Hugging Face)
- Uses pre-trained models for text classification
- Fallback to rule-based categorization
- Returns confidence scores and alternatives

### 2. Financial Forecasting (OpenAI)
- GPT-3.5-turbo for intelligent forecasting
- Fallback to statistical forecasting
- Supports multiple forecast types and timeframes

### 3. Anomaly Detection (Statistical)
- Statistical analysis using standard deviation
- Configurable sensitivity levels
- Identifies unusual spending patterns

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Rate limiting
- CORS protection
- Helmet security headers
- Input validation

## Error Handling

Centralized error handling with:
- HTTP status codes
- Structured error responses
- Development vs production error details
- Logging for debugging

## Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

## Deployment

### Environment Variables for Production
```env
NODE_ENV=production
PORT=5000
SUPABASE_URL=your_production_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_production_service_role_key
JWT_SECRET=your_production_jwt_secret
```

### PM2 Deployment
```bash
npm install -g pm2
pm2 start server.js --name "finsight-backend"
pm2 save
pm2 startup
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For support and questions:
- Create an issue in the repository
- Contact: your-email@example.com

## Roadmap

- [ ] Real-time notifications
- [ ] Advanced analytics dashboard
- [ ] Multi-currency support
- [ ] Bank account integration
- [ ] Mobile app API
- [ ] Webhook support
- [ ] Advanced AI models
- [ ] Performance optimization
