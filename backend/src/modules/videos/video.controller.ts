import { Request, Response, NextFunction } from 'express';
import * as videoService from './video.service';
import { AuthRequest } from '../../middleware/authMiddleware';

export const getById = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const video = await videoService.getById(req.params.videoId, req.user!.userId);
    res.json(video);
  } catch (error) {
    next(error);
  }
};

export const summarize = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const summary = await videoService.summarize(req.params.videoId);
    res.json({ summary });
  } catch (error) {
    next(error);
  }
};
