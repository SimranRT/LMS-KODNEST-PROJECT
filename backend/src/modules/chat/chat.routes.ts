import { Router } from 'express';
import { authMiddleware } from '../../middleware/authMiddleware';
import * as chatController from './chat.controller';

const router = Router();

router.post('/videos/:videoId', authMiddleware, chatController.askAboutVideo);

export default router;
