import { Request, Response, NextFunction } from 'express';
import * as progressService from './progress.service';
import { AuthRequest } from '../../middleware/authMiddleware';

export const getSubjectProgress = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const progress = await progressService.getSubjectProgress(req.params.subjectId, req.user!.userId);
    res.json(progress);
  } catch (error) {
    next(error);
  }
};

export const getVideoProgress = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const progress = await progressService.getVideoProgress(req.params.videoId, req.user!.userId);
    res.json(progress);
  } catch (error) {
    next(error);
  }
};

export const updateVideoProgress = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const progress = await progressService.updateVideoProgress(req.params.videoId, req.user!.userId, req.body);
    res.json(progress);
  } catch (error) {
    next(error);
  }
};
