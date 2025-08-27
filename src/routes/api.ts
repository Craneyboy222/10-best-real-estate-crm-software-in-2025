import express from 'express';
export const api = express.Router();
api.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});
api.get('/info', (_req, res) => {
  res.json({ name: "10 Best Real Estate CRM Software in 2025", description: "Modern 10 Best Real Estate CRM Software in 2025 app with enterprise quality.", quality: 'enterprise' });
});
export default api;
