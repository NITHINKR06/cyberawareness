import { initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

let firebaseAuth;

async function verifyIdentity(req, res, next) {
  const token = /^Bearer ([^\s]+)$/i.exec(req.get('authorization') ?? '')?.[1];
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  const projectId = process.env.FIREBASE_PROJECT_ID?.trim();
  if (!projectId || process.env.FIREBASE_AUTH_EMULATOR_HOST) {
    return res.status(503).json({ error: 'Authentication service unavailable' });
  }

  try {
    firebaseAuth ??= getAuth(initializeApp({ projectId }, 'walrus-api'));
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
