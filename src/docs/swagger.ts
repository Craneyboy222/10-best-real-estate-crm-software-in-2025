import swaggerJsDoc from 'swagger-jsdoc';

const swaggerOptions = {
  swaggerDefinition: {
    openapi: '3.0.0',
    info: {
      title: 'Real Estate CRM Comparison API',
      version: '1.0.0',
      description: 'API for comparing top real estate CRMs',
      contact: {
        name: 'Support Team',
        email: 'support@example.com'
      },
      servers: ['http://localhost:5000']
    },
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    },
    security: [
      {
        bearerAuth: []
      }
    ]
  },
  apis: ['./src/routes/*.js']
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
export default swaggerDocs;