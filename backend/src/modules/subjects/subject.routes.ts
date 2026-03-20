import { Router } from 'express';
import * as subjectController from './subject.controller';
import { authMiddleware } from '../../middleware/authMiddleware';

const router = Router();

router.get('/', subjectController.getAll);
router.get('/:subjectId', subjectController.getById);
router.get('/:subjectId/tree', authMiddleware, subjectController.getTree);
router.get('/:subjectId/first-video', authMiddleware, subjectController.getFirstVideo);

export default router;
