import express, { Request, Response } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateUser, authorizeAdmin } from '../middleware/auth';
import { getAllCRMs, getCRMById, addCRM, updateCRM, deleteCRM } from '../controllers/crmController';

const router = express.Router();

// GET /crms - Retrieves a list of top 10 CRMs
router.get('/crms', authenticateUser, async (req: Request, res: Response) => {
  try {
    const crms = await getAllCRMs();
    res.status(200).json(crms);
  } catch (error) {
    console.error('Error retrieving CRMs:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET /crms/:id - Retrieves detailed information about a specific CRM
router.get('/crms/:id', [
  authenticateUser,
  param('id').isInt().withMessage('CRM ID must be an integer')
], async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const crm = await getCRMById(parseInt(req.params.id, 10));
    if (crm) {
      res.status(200).json(crm);
    } else {
      res.status(404).json({ error: 'CRM not found' });
    }
  } catch (error) {
    console.error('Error retrieving CRM:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// POST /crms - Adds a new CRM (Admin only)
router.post('/crms', [
  authenticateUser,
  authorizeAdmin,
  body('name').isString().withMessage('Name is required'),
  body('features').isString().withMessage('Features are required'),
  body('pricing').isString().withMessage('Pricing is required')
], async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const newCRM = await addCRM(req.body);
    res.status(201).json(newCRM);
  } catch (error) {
    console.error('Error adding CRM:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// PUT /crms/:id - Updates an existing CRM (Admin only)
router.put('/crms/:id', [
  authenticateUser,
  authorizeAdmin,
  param('id').isInt().withMessage('CRM ID must be an integer'),
  body('name').optional().isString(),
  body('features').optional().isString(),
  body('pricing').optional().isString()
], async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const updatedCRM = await updateCRM(parseInt(req.params.id, 10), req.body);
    if (updatedCRM) {
      res.status(200).json(updatedCRM);
    } else {
      res.status(404).json({ error: 'CRM not found' });
    }
  } catch (error) {
    console.error('Error updating CRM:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// DELETE /crms/:id - Deletes a CRM (Admin only)
router.delete('/crms/:id', [
  authenticateUser,
  authorizeAdmin,
  param('id').isInt().withMessage('CRM ID must be an integer')
], async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const success = await deleteCRM(parseInt(req.params.id, 10));
    if (success) {
      res.status(204).send();
    } else {
      res.status(404).json({ error: 'CRM not found' });
    }
  } catch (error) {
    console.error('Error deleting CRM:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;