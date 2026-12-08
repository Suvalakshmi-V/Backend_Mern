import jwt from 'jsonwebtoken';
import { findUserById } from '../services/dataStore.js';

const getJwtSecret = () => process.env.JWT_SECRET || 'smartbus-dev-jwt-secret';

export const signAuthToken = (user) => {
  return jwt.sign(
    {
      sub: user.id,
      email: user.email,
      role: user.role,
    },
    getJwtSecret(),
    { expiresIn: '12h' }
  );
};

export const authenticate = async (req, res, next) => {
  try {
    const header = req.headers.authorization || '';
    if (!header.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Authentication token required' });
    }

    const token = header.slice(7).trim();
    const decoded = jwt.verify(token, getJwtSecret());
    const user = await findUserById(decoded.sub);

    if (!user || !user.isActive) {
      return res.status(401).json({ error: 'Invalid or inactive user session' });
    }

    const { passwordHash, ...safeUser } = user;
    req.user = safeUser;
    return next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired authentication token' });
  }
};

export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        error: `Access denied. Required role: ${allowedRoles.join(' or ')}`,
      });
    }
    return next();
  };
};
