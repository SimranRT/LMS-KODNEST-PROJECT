import jwt, { SignOptions } from 'jsonwebtoken';
import { jwtConfig } from '../config/security';

export const signAccessToken = (userId: string) => {
  const options: SignOptions = { expiresIn: jwtConfig.accessExpiresIn as any };
  return jwt.sign({ userId }, jwtConfig.accessSecret, options);
};

export const signRefreshToken = (userId: string) => {
  const options: SignOptions = { expiresIn: jwtConfig.refreshExpiresIn as any };
  return jwt.sign({ userId }, jwtConfig.refreshSecret, options);
};

export const verifyAccessToken = (token: string) => {
  return jwt.verify(token, jwtConfig.accessSecret) as { userId: string };
};

export const verifyRefreshToken = (token: string) => {
  return jwt.verify(token, jwtConfig.refreshSecret) as { userId: string };
};
