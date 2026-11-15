import express from 'express';
import { getRequests, createRequest, updateRequestStatus } from '../controllers/requestController.js';
import { protect, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getRequests);
router.post('/', protect, requireRole('investor'), createRequest);
router.patch('/:id', protect, updateRequestStatus);

export default router;
