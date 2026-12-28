import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';

export const AUTH_COOKIE_NAME = 'portfolio_token';

export const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not configured in environment variables.');
  }
  return secret;
};

export const generateToken = (adminId) =>
  jwt.sign({ id: adminId }, getJwtSecret(), {
    expiresIn: '7d',
  });

export const protect = async (req, res, next) => {
  try {
    let token = null;

    if (req.cookies?.[AUTH_COOKIE_NAME]) {
      token = req.cookies[AUTH_COOKIE_NAME];
    } else if (req.headers.authorization?.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({ message: 'Not authorized. Please sign in.' });
    }

    const decoded = jwt.verify(token, getJwtSecret());
    const admin = await Admin.findById(decoded.id).select('-password');

    if (!admin) {
      return res.status(401).json({ message: 'Account no longer exists. Please sign in again.' });
    }

    req.admin = admin;
    return next();
  } catch (error) {
    if (error.name === 'TokenExpiredError' || error.name === 'JsonWebTokenError') {
      return res.status(401).json({ message: 'Invalid or expired session. Please sign in again.' });
    }
    return next(error);
  }
};
