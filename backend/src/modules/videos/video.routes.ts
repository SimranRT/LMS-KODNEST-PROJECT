import { Router } from 'express';
import * as videoController from './video.controller';
import { authMiddleware } from '../../middleware/authMiddleware';

const router = Router();

router.get('/:videoId', authMiddleware, videoController.getById);
router.post('/:videoId/summarize', authMiddleware, videoController.summarize);

export default router;
