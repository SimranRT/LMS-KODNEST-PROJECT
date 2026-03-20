import { Response, NextFunction } from 'express';
import { AuthRequest } from '../../middleware/authMiddleware';
import * as chatService from './chat.service';

export const askAboutVideo = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { message, messages } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ message: 'A chat message is required.' });
    }

    const result = await chatService.askAboutVideo(req.params.videoId, message, Array.isArray(messages) ? messages : []);
    res.json(result);
  } catch (error) {
    next(error);
  }
};
