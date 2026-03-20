import { env } from './env';

export const jwtConfig = {
  accessSecret: env.JWT.ACCESS_SECRET,
  refreshSecret: env.JWT.REFRESH_SECRET,
  accessExpiresIn: '15m',
  refreshExpiresIn: '30d',
};

export const cookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: env.NODE_ENV === 'production' ? ('none' as const) : ('lax' as const),
  ...(env.COOKIE_DOMAIN ? { domain: env.COOKIE_DOMAIN } : {}),
  maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
};

export const corsOptions = {
  origin: env.CORS_ORIGIN,
  credentials: true,
};
