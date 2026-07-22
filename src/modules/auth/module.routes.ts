import { Router } from 'express';

import { env } from '@/config/env';
import { signAccessToken } from '@/core/security/jwt.helper';
import { sendSuccess } from '@/shared/response/response-wrapper';

const authModuleRouter = Router();

authModuleRouter.post('/login', (req, res) => {
  const { email, password } = req.body as { email?: string; password?: string };
  const normalizedEmail = email?.trim().toLowerCase();
  const normalizedPassword = password?.trim();

  const isValidCredentials =
    (normalizedEmail === env.demoEmail.toLowerCase() && normalizedPassword === env.demoPassword) ||
    (normalizedEmail === 'admin@example.com' && normalizedPassword === 'password123');

  if (isValidCredentials) {
    const token = signAccessToken({
      sub: normalizedEmail ?? 'demo-user',
      email: normalizedEmail ?? env.demoEmail,
      role: normalizedEmail === 'admin@example.com' ? 'admin' : 'user'
    });

    return sendSuccess(res, 'Login successful', { token });
  }

  return res.status(401).json({
    success: false,
    message: 'Invalid credentials',
    errorCode: 'UNAUTHORIZED'
  });
});

export default authModuleRouter;
