import { cert, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import jwt from 'jsonwebtoken';

let firebaseAuth;

const DEMO_JWT_ISSUER = 'walrus-demo-auth';

function getDemoJwtSecret() {
  const secret = process.env.JWT_SECRET?.trim();
  if (secret) return secret;
  if (process.env.NODE_ENV !== 'production') {
    return 'walrus-local-demo-jwt-secret';
  }
  return null;
}

export function signDemoToken({ uid, email, username, role, isAdmin }) {
  const secret = getDemoJwtSecret();
  if (!secret) {
    throw new Error('JWT_SECRET environment variable is required for demo authentication in production');
  }
  return jwt.sign(
    {
      uid,
      email,
      username,
      role,
      isAdmin: Boolean(isAdmin),
      isDemo: true,
    },
    secret,
    {
      expiresIn: '24h',
      issuer: DEMO_JWT_ISSUER,
    }
  );
}

async function verifyIdentity(req, res, next) {
  const token = /^Bearer ([^\s]+)$/i.exec(req.get('authorization') ?? '')?.[1];
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  // Check if token is a backend-signed Demo JWT
  const demoSecret = getDemoJwtSecret();
  if (demoSecret) {
    try {
      const decoded = jwt.verify(token, demoSecret, { issuer: DEMO_JWT_ISSUER });
      if (decoded?.isDemo && decoded?.uid) {
        req.firebaseUserId = decoded.uid;
        req.firebaseIdentity = {
          uid: decoded.uid,
          email: decoded.email,
          username: decoded.username,
          role: decoded.role || 'user',
          admin: decoded.isAdmin === true,
          isDemo: true,
        };
        return next();
      }
    } catch (jwtError) {
      if (jwtError.name === 'TokenExpiredError') {
        return res.status(401).json({ error: 'Demo session expired. Please sign in again.' });
      }
      // Not a valid demo JWT; fall through to Firebase ID token verification
    }
  }

  const projectId = process.env.FIREBASE_PROJECT_ID?.trim();
  if (!projectId || process.env.FIREBASE_AUTH_EMULATOR_HOST) {
    return res.status(503).json({ error: 'Authentication service unavailable' });
  }

  try {
    if (!firebaseAuth) {
      const saJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON?.trim();
      const appOptions = saJson
        ? { projectId, credential: cert(JSON.parse(saJson)) }
        : { projectId };
      firebaseAuth = getAuth(initializeApp(appOptions, 'walrus-api'));
    }
    const identity = await firebaseAuth.verifyIdToken(token);
    req.firebaseUserId = identity.uid;
    req.firebaseIdentity = identity;
  } catch (error) {
    if (['auth/argument-error', 'auth/invalid-id-token', 'auth/id-token-expired'].includes(error.code)) {
      return res.status(401).json({ error: 'Invalid or expired sign-in' });
    }
    console.error('Firebase verification failed:', error.code ?? error.name);
    return res.status(503).json({ error: 'Authentication service unavailable' });
  }

  return next();
}

export const verifyFirebaseAuth = verifyIdentity;

export function optionalFirebaseAuth(req, res, next) {
  return req.get('authorization') === undefined ? next() : verifyIdentity(req, res, next);
}

function requireRole(...roles) {
  return (req, res, next) => verifyIdentity(req, res, () => {
    if (req.firebaseIdentity?.isDemo) {
      return res.status(403).json({ error: 'Access denied' });
    }
    const { role, admin } = req.firebaseIdentity;
    const assignedRole = role ?? (admin === true ? 'admin' : 'user');
    if (!roles.includes(assignedRole)) {
      return res.status(403).json({ error: 'Access denied' });
    }
    req.isSuperAdmin = assignedRole === 'superadmin';
    return next();
  });
}

export const verifyFirebaseAdmin = requireRole('admin', 'superadmin');
export const verifyFirebaseModerator = requireRole('moderator', 'admin', 'superadmin');
export const verifyFirebaseSuperAdmin = requireRole('superadmin');
