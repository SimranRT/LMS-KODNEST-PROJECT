import { Request, Response, NextFunction } from 'express';
import * as subjectService from './subject.service';
import { AuthRequest } from '../../middleware/authMiddleware';

export const getAll = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const subjects = await subjectService.getAll(req.query);
    res.json(subjects);
  } catch (error) {
    next(error);
  }
};

export const getById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const subject = await subjectService.getById(req.params.subjectId);
    res.json(subject);
  } catch (error) {
    next(error);
  }
};

export const getTree = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const tree = await subjectService.getTree(req.params.subjectId, req.user!.userId);
    res.json(tree);
  } catch (error) {
    next(error);
  }
};

export const getFirstVideo = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const firstVideo = await subjectService.getFirstVideo(req.params.subjectId, req.user!.userId);
    res.json(firstVideo);
  } catch (error) {
    next(error);
  }
};
