import express from 'express';
import User from '../models/User.js';
import { sanitizeInput } from '../middleware/validation.js';
import { authRateLimit } from '../middleware/security.js';
import { csrfProtectionMiddleware } from '../middleware/csrfProtection.js';

import { optionalFirebaseAuth, verifyFirebaseAuth } from '../middleware/firebaseAdminAuth.js';

const router = express.Router();

// Test endpoint
router.get('/test', (req, res) => {
  res.json({ 
    message: 'Auth route is working', 
    timestamp: new Date().toISOString(),
    note: 'Authentication is now handled by Firebase/Firestore'
  });
});

// DEPRECATED: Registration endpoint
// This is kept for backward compatibility but should NOT be used
router.post('/register', authRateLimit, csrfProtectionMiddleware, sanitizeInput, async (req, res) => {
  return res.status(410).json({ 
    error: 'This endpoint is deprecated',
    message: 'User registration is now handled by Firebase Authentication',
    instructions: 'Please use Firebase Auth instead of this endpoint'
  });
});

// DEPRECATED: Login endpoint  
// This is kept for backward compatibility but should NOT be used
router.post('/login', authRateLimit, csrfProtectionMiddleware, sanitizeInput, async (req, res) => {
  return res.status(410).json({ 
    error: 'This endpoint is deprecated',
    message: 'User login is now handled by Firebase Authentication',
    instructions: 'Please use Firebase Auth instead of this endpoint'
  });
});

router.get('/verify', verifyFirebaseAuth, (_req, res) => {
  res.json({ authenticated: true });
});

async function attachMongoUser(req, _res, next) {
  const firebaseUid = req.firebaseUserId;
  if (!firebaseUid) return next();

  let user = await User.findOne({ firebaseUid });
  if (!user) {
    try {
      user = await User.create({
        username: `user_${firebaseUid.substring(0, 8)}`,
        email: `${firebaseUid}@firebase.local`,
        firebaseUid,
      });
    } catch (error) {
      if (error.code !== 11000) throw error;
      user = await User.findOne({ firebaseUid });
      if (!user) throw error;
    }
  }

  req.userId = user._id;
  return next();
}

export const authenticateToken = [verifyFirebaseAuth, attachMongoUser];
export const optionalAccount = [optionalFirebaseAuth, attachMongoUser];

export default router;
