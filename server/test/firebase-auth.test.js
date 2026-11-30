import express from 'express';
import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  optionalFirebaseAuth,
  verifyFirebaseAdmin,
  verifyFirebaseAuth,
  verifyFirebaseModerator,
  verifyFirebaseSuperAdmin,
} from '../middleware/firebaseAdminAuth.js';

const { verifyIdToken } = vi.hoisted(() => ({ verifyIdToken: vi.fn() }));
vi.mock('firebase-admin/app', () => ({ initializeApp: vi.fn() }));
vi.mock('firebase-admin/auth', () => ({ getAuth: () => ({ verifyIdToken }) }));

describe('Firebase API guards', () => {
  const app = express();
  const identity = (req, res) => res.json({ uid: req.firebaseUserId ?? null });
  app.get('/public', optionalFirebaseAuth, identity);
  app.get('/account', verifyFirebaseAuth, identity);
  app.get('/moderator', verifyFirebaseModerator, identity);
  app.get('/admin', verifyFirebaseAdmin, identity);
  app.get('/superadmin', verifyFirebaseSuperAdmin, identity);

  beforeEach(() => {
    vi.stubEnv('FIREBASE_PROJECT_ID', 'walrus-test');
    vi.stubEnv('FIREBASE_AUTH_EMULATOR_HOST', '');
    verifyIdToken.mockReset();
  });

  afterEach(() => vi.unstubAllEnvs());

  it('keeps guest reads available and requires sign-in for account reads', async () => {
    await request(app).get('/public').expect(200, { uid: null });
    await request(app).get('/account').expect(401);
    expect(verifyIdToken).not.toHaveBeenCalled();
  });

  it('rejects a token the verifier does not accept', async () => {
    verifyIdToken.mockRejectedValue({ code: 'auth/argument-error' });
    await request(app).get('/account').set('Authorization', 'Bearer invalid-token').expect(401);
  });

  it('uses the UID returned by the verifier', async () => {
    verifyIdToken.mockResolvedValue({ uid: 'verified-user' });
    await request(app).get('/account').set('Authorization', 'Bearer test-token')
      .expect(200, { uid: 'verified-user' });
  });

  it.each([
    [undefined, '/moderator', 403],
    ['moderator', '/moderator', 200],
    ['moderator', '/admin', 403],
    ['admin', '/admin', 200],
    ['admin', '/superadmin', 403],
    ['superadmin', '/superadmin', 200],
  ])('applies role %s to %s', async (role, path, status) => {
    verifyIdToken.mockResolvedValue({ uid: 'verified-user', role });
    await request(app).get(path).set('Authorization', 'Bearer test-token').expect(status);
  });

  it('fails closed when the backend project is missing', async () => {
    vi.stubEnv('FIREBASE_PROJECT_ID', '');
    await request(app).get('/account').set('Authorization', 'Bearer test-token').expect(503);
    expect(verifyIdToken).not.toHaveBeenCalled();
  });
});
