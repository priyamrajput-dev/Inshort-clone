import { Router } from 'express';
import {
  createNews,
  getNews,
  getAllNews,
  getNewsByCategory,
  getTodayNews,
  getNewsById,
  updateNews,
  deleteNews,
  trackArticleView
} from '../controllers/news.controller.js';
import { verifyJWT } from '../middleware/auth.middleware.js';
import { upload } from '../middleware/upload.middleware.js';

const router = Router();

// Public routes
router.get('/news', getNews);
router.get('/news/:category', getNewsByCategory);
router.get('/getnews', getAllNews);
router.get('/getnews/today', getTodayNews);
router.get('/getnews/:id', getNewsById);
router.patch('/news/:id/view', trackArticleView);

// Protected routes
router.post('/addnews', verifyJWT, upload.single('image'), createNews);
router.put('/updatenews/:id', verifyJWT, upload.single('image'), updateNews);
router.put('/editnews/:id', verifyJWT, upload.single('image'), updateNews); // Keep compatibility with legacy frontend route
router.delete('/deletenews/:id', verifyJWT, deleteNews);

export default router;
export { router as newsRouter };
