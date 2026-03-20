import dotenv from 'dotenv';
dotenv.config();

const toBoolean = (value: string | undefined, fallback: boolean) => {
  if (value === undefined) return fallback;
  return ['1', 'true', 'yes', 'on'].includes(value.toLowerCase());
};

export const env = {
  PORT: Number(process.env.PORT) || 3000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  DATABASE_URL: process.env.DATABASE_URL || '',
  DB: {
    HOST: process.env.DB_HOST || 'localhost',
    PORT: Number(process.env.DB_PORT) || 3306,
    USER: process.env.DB_USER || 'root',
    PASSWORD: process.env.DB_PASSWORD || '',
    NAME: process.env.DB_NAME || 'lms',
    SSL: toBoolean(process.env.DB_SSL, true),
    SSL_CA_PATH: process.env.DB_SSL_CA_PATH || '',
  },
  JWT: {
    ACCESS_SECRET: process.env.JWT_ACCESS_SECRET || 'access-secret',
    REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || 'refresh-secret',
  },
  HUGGINGFACE_API_KEY: process.env.HUGGINGFACE_API_KEY || '',
  HUGGINGFACE_CHAT_MODEL: process.env.HUGGINGFACE_CHAT_MODEL || 'google/flan-t5-base',
  CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:3000',
  COOKIE_DOMAIN: process.env.COOKIE_DOMAIN || '',
};
