export const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'Expense App API',
    version: '1.0.0',
    description: 'Simple Expense Request API - Employee requests & Admin approval',
  },
  servers: [{ url: 'http://localhost:3000', description: 'Development' }],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
  },
  paths: {
    '/auth/login': {
      post: {
        summary: 'Login',
        tags: ['Auth'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['username', 'password'],
                properties: {
                  username: { type: 'string', example: 'user' },
                  password: { type: 'string', example: 'user123' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Success - returns token and user info' },
          401: { description: 'Invalid credentials' },
        },
      },
    },
    '/expenses': {
      post: {
        summary: 'Create expense request (User)',
        tags: ['Expenses'],
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['itemName', 'amount', 'reason'],
                properties: {
                  itemName: { type: 'string', example: 'Office Supplies' },
                  amount: { type: 'number', example: 150.5 },
                  reason: { type: 'string', example: 'Printer paper and pens' },
                },
              },
            },
          },
        },
        responses: {
          201: { description: 'Expense request created' },
          400: { description: 'Validation error' },
        },
      },
    },
    '/expenses/my': {
      get: {
        summary: 'Get my expense requests (User)',
        tags: ['Expenses'],
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'List of user expense requests' } },
      },
    },
    '/expenses/all': {
      get: {
        summary: 'Get all expense requests (Admin)',
        tags: ['Expenses'],
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: 'List of all expense requests' } },
      },
    },
    '/expenses/{id}': {
      delete: {
        summary: 'Delete expense request (only Pending, own requests for User)',
        tags: ['Expenses'],
        security: [{ bearerAuth: [] }],
        parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'string' } }],
        responses: {
          204: { description: 'Deleted' },
          400: { description: 'Can only delete Pending requests' },
        },
      },
    },
    '/expenses/{id}/approve': {
      patch: {
        summary: 'Approve expense request (Admin)',
        tags: ['Expenses'],
        security: [{ bearerAuth: [] }],
        parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'string' } }],
        responses: {
          200: { description: 'Approved' },
          400: { description: 'Can only approve Pending requests' },
        },
      },
    },
    '/expenses/{id}/reject': {
      patch: {
        summary: 'Reject expense request (Admin)',
        tags: ['Expenses'],
        security: [{ bearerAuth: [] }],
        parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'string' } }],
        responses: {
          200: { description: 'Rejected' },
          400: { description: 'Can only reject Pending requests' },
        },
      },
    },
    '/health': {
      get: {
        summary: 'Health check',
        tags: ['System'],
        responses: { 200: { description: 'OK' } },
      },
    },
  },
};
