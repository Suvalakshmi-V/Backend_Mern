import bcrypt from 'bcryptjs';
import { createUser, findUserByEmail } from '../services/dataStore.js';
import { signAuthToken } from '../middleware/authMiddleware.js';

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password || password.length < 6) {
      return res.status(400).json({
        error: 'Name, valid email, and password (min 6 characters) are required',
      });
    }

    const existing = await findUserByEmail(email);
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    // Public registration always creates a passenger account; staff roles are provisioned by Admin.
    const user = await createUser({
      name: name.trim(),
      email: email.trim(),
      passwordHash,
      role: 'passenger',
    });

    const token = signAuthToken(user);
    const { passwordHash: _ignored, ...safeUser } = user;
    return res.status(201).json({ token, user: safeUser });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Registration failed' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await findUserByEmail(email);
    if (!user || !user.isActive) {
      return res.status(401).json({ error: 'Invalid credentials or inactive account' });
    }

    const passwordMatch = await bcrypt.compare(password, user.passwordHash);
    if (!passwordMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = signAuthToken(user);
    const { passwordHash: _ignored, ...safeUser } = user;
    return res.json({ token, user: safeUser });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Login failed' });
  }
};

export const getCurrentUser = async (req, res) => {
  return res.json({ user: req.user });
};
