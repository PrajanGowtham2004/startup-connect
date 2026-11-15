import express from 'express';
import {
  getStartups,
  getStartupById,
  createStartup,
  updateStartup,
  deleteStartup,
  incrementViews,
  toggleBookmark,
  getBookmarks,
} from '../controllers/startupController.js';
import { protect, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getStartups);
router.get('/bookmarks', protect, getBookmarks);
router.get('/:id', getStartupById);
router.post('/', protect, requireRole('entrepreneur'), createStartup);
router.put('/:id', protect, updateStartup);
router.delete('/:id', protect, deleteStartup);
router.post('/:id/view', incrementViews);
router.post('/:id/bookmark', protect, requireRole('investor'), toggleBookmark);

export default router;
