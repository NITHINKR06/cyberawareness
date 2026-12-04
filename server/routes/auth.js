import express from 'express';
import mongoose from 'mongoose';
import User from '../models/User.js';
import { sanitizeInput } from '../middleware/validation.js';
import { authRateLimit } from '../middleware/security.js';
import { csrfProtectionMiddleware } from '../middleware/csrfProtection.js';

import { optionalFirebaseAuth, signDemoToken, verifyFirebaseAuth } from '../middleware/firebaseAdminAuth.js';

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

const DEMO_PROFILES = {
  user: {
    firebaseUid: 'demo-user-uid',
    username: 'demo_user',
    email: 'demo.user@walrus.local',
    role: 'user',
    isAdmin: false,
    totalPoints: 150,
    currentStreak: 3,
    level: 2,
  },
  admin: {
    firebaseUid: 'demo-admin-uid',
    username: 'demo_admin',
    email: 'demo.admin@walrus.local',
    role: 'admin',
    isAdmin: true,
    totalPoints: 500,
    currentStreak: 7,
    level: 5,
  },
};

// Demo login endpoint (works in both local and production)
router.post('/demo-login', authRateLimit, sanitizeInput, async (req, res) => {
  try {
    const requestedRole = req.body?.role === 'admin' ? 'admin' : req.body?.role === 'user' || !req.body?.role ? 'user' : null;
    if (!requestedRole) {
      return res.status(400).json({ error: 'Invalid demo role. Must be "user" or "admin".' });
    }

    const profile = DEMO_PROFILES[requestedRole];
    let userData = {
      id: profile.firebaseUid,
      firebaseUid: profile.firebaseUid,
      username: profile.username,
      email: profile.email,
      role: profile.role,
      isAdmin: profile.isAdmin,
      totalPoints: profile.totalPoints,
      currentStreak: profile.currentStreak,
      level: profile.level,
    };

    if (mongoose.connection.readyState === 1) {
      let user = await User.findOne({
        $or: [{ firebaseUid: profile.firebaseUid }, { email: profile.email }],
      });

      if (!user) {
        user = await User.create({
          firebaseUid: profile.firebaseUid,
          username: profile.username,
          email: profile.email,
          role: profile.role,
          isAdmin: profile.isAdmin,
          totalPoints: profile.totalPoints,
          currentStreak: profile.currentStreak,
          level: profile.level,
          isActive: true,
          isBanned: false,
        });
      } else {
        user.firebaseUid = profile.firebaseUid;
        user.role = profile.role;
        user.isAdmin = profile.isAdmin;
        user.isActive = true;
        user.isBanned = false;
        user.lastLoginDate = new Date();
        user.lastActivity = new Date();
        await user.save();
      }

      userData = {
        id: user._id.toString(),
        firebaseUid: profile.firebaseUid,
        username: user.username,
        email: user.email,
        role: profile.role,
        isAdmin: profile.isAdmin,
        totalPoints: user.totalPoints,
        currentStreak: user.currentStreak,
        level: user.level,
      };
    } else {
      console.warn('⚠️ MongoDB not connected; issuing demo token without DB persistence');
    }

    const token = signDemoToken({
      uid: profile.firebaseUid,
      email: userData.email,
      username: userData.username,
      role: profile.role,
      isAdmin: profile.isAdmin,
    });

    return res.json({
      token,
      isDemo: true,
      user: userData,
    });
  } catch (error) {
    console.error('Demo login error:', error);
    return res.status(500).json({ error: 'Failed to create demo session' });
  }
});

router.get('/verify', verifyFirebaseAuth, (req, res) => {
  res.json({
    authenticated: true,
    isDemo: Boolean(req.firebaseIdentity?.isDemo),
    role: req.firebaseIdentity?.role || (req.firebaseIdentity?.admin ? 'admin' : 'user'),
  });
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
