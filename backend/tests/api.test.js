const request = require('supertest');
const app = require('../server');

describe('API Endpoints', () => {
  let authToken;
  let userId;

  beforeAll(async () => {
    // Register a test user and get token
    const registerResponse = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'test@example.com',
        password: 'testpassword123',
        first_name: 'Test',
        last_name: 'User'
      });

    authToken = registerResponse.body.data.token;
    userId = registerResponse.body.data.user.id;
  });

  describe('Authentication', () => {
    test('POST /api/auth/register - should register new user', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({
          email: 'newuser@example.com',
          password: 'newpassword123',
          first_name: 'New',
          last_name: 'User'
        });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.user).toHaveProperty('email');
      expect(response.body.data.token).toBeDefined();
    });

    test('POST /api/auth/login - should login existing user', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'testpassword123'
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.token).toBeDefined();
    });

    test('GET /api/auth/profile - should get user profile with valid token', async () => {
      const response = await request(app)
        .get('/api/auth/profile')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.user).toHaveProperty('email');
    });
  });

  describe('Transactions', () => {
    let transactionId;

    test('POST /api/transactions - should create new transaction', async () => {
      const response = await request(app)
        .post('/api/transactions')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          amount: 50.00,
          description: 'Test transaction',
          transaction_type: 'expense',
          date: '2024-01-20'
        });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.transaction).toHaveProperty('id');
      
      transactionId = response.body.data.transaction.id;
    });

    test('GET /api/transactions - should get user transactions', async () => {
      const response = await request(app)
        .get('/api/transactions')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data.transactions)).toBe(true);
    });

    test('GET /api/transactions/:id - should get specific transaction', async () => {
      const response = await request(app)
        .get(`/api/transactions/${transactionId}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.transaction.id).toBe(transactionId);
    });

    test('PUT /api/transactions/:id - should update transaction', async () => {
      const response = await request(app)
        .put(`/api/transactions/${transactionId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          amount: 75.00,
          description: 'Updated test transaction'
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.transaction.amount).toBe(75.00);
    });

    test('DELETE /api/transactions/:id - should delete transaction', async () => {
      const response = await request(app)
        .delete(`/api/transactions/${transactionId}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });
  });

  describe('Forecasts', () => {
    test('POST /api/forecasts/generate - should generate forecast', async () => {
      // First create some transactions for forecasting
      const transactions = [
        { amount: 100, description: 'Test 1', transaction_type: 'expense', date: '2024-01-01' },
        { amount: 150, description: 'Test 2', transaction_type: 'expense', date: '2024-01-02' },
        { amount: 200, description: 'Test 3', transaction_type: 'expense', date: '2024-01-03' }
      ];

      for (const transaction of transactions) {
        await request(app)
          .post('/api/transactions')
          .set('Authorization', `Bearer ${authToken}`)
          .send(transaction);
      }

      const response = await request(app)
        .post('/api/forecasts/generate')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          forecast_type: 'expense',
          months: 3
        });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.forecast).toHaveProperty('forecast_type');
    });
  });

  describe('Anomalies', () => {
    test('POST /api/anomalies/detect - should detect anomalies', async () => {
      const response = await request(app)
        .post('/api/anomalies/detect')
        .set('Authorization', `Bearer ${authToken}`)
        .query({ sensitivity: 0.1 });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('anomalies');
    });
  });

  describe('AI Services', () => {
    test('POST /api/ai/categorize-expense - should categorize expense', async () => {
      const response = await request(app)
        .post('/api/ai/categorize-expense')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          description: 'Uber ride to airport',
          amount: 35.50
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.categorization).toHaveProperty('category');
    });

    test('GET /api/ai/status - should get AI service status', async () => {
      const response = await request(app)
        .get('/api/ai/status')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.status).toHaveProperty('services');
    });
  });

  describe('Health Check', () => {
    test('GET /health - should return server status', async () => {
      const response = await request(app).get('/health');

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('OK');
      expect(response.body.service).toBe('Finsight Analytics Backend');
    });
  });
});
