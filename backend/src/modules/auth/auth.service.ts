import { db } from '../../config/db';
import { tables } from '../../config/tables';
import { hashPassword, comparePassword } from '../../utils/password';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../../utils/jwt';

export const register = async (email: string, password: string, name: string) => {
  const password_hash = await hashPassword(password);
  const [userId] = await db(tables.users).insert({ email, password_hash, name });
  const user = { id: userId, email, name };
  const accessToken = signAccessToken(String(userId));
  const refreshToken = signRefreshToken(String(userId));

  await db(tables.refreshTokens).insert({
    user_id: userId,
    token_hash: refreshToken, // In production, hash this token
    expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
  });

  return { user, accessToken, refreshToken };
};

export const login = async (email: string, password: string) => {
  const user = await db(tables.users).where({ email }).first();
  if (!user || !(await comparePassword(password, user.password_hash))) {
    throw { status: 401, message: 'Invalid credentials' };
  }

  const accessToken = signAccessToken(String(user.id));
  const refreshToken = signRefreshToken(String(user.id));

  await db(tables.refreshTokens).insert({
    user_id: user.id,
    token_hash: refreshToken,
    expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
  });

  return { user: { id: user.id, email: user.email, name: user.name }, accessToken, refreshToken };
};

export const refresh = async (token: string) => {
  if (!token) throw { status: 401, message: 'Refresh token required' };

  const decoded = verifyRefreshToken(token);
  const storedToken = await db(tables.refreshTokens)
    .where({ user_id: decoded.userId, token_hash: token })
    .whereNull('revoked_at')
    .where('expires_at', '>', new Date())
    .first();

  if (!storedToken) throw { status: 401, message: 'Invalid or expired refresh token' };

  const accessToken = signAccessToken(decoded.userId);
  const newRefreshToken = signRefreshToken(decoded.userId);

  // Revoke old token and store new one
  await db(tables.refreshTokens).where({ id: storedToken.id }).update({ revoked_at: new Date() });
  await db(tables.refreshTokens).insert({
    user_id: decoded.userId,
    token_hash: newRefreshToken,
    expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
  });

  return { accessToken, newRefreshToken };
};

export const logout = async (token: string) => {
  if (token) {
    await db(tables.refreshTokens).where({ token_hash: token }).update({ revoked_at: new Date() });
  }
};
