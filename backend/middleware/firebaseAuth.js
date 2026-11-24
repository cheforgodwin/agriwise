import { firebaseAuth } from '../config/firebaseAdmin.js';

export async function verifyFirebaseToken(req, res, next) {
  try {
    const header = req.headers.authorization || '';

    if (!header.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const token = header.substring(7);
    const decoded = await firebaseAuth.verifyIdToken(token, true);

    if (!decoded.email_verified) {
      return res.status(403).json({ error: 'Email verification required' });
    }

    if (decoded.firebase?.sign_in_second_factor !== 'totp') {
      return res.status(403).json({
        error: 'Two-factor authentication required',
        code: 'MFA_REQUIRED'
      });
    }

    req.firebaseUser = decoded;
    req.firebaseUid = decoded.uid;

    next();
  } catch (error) {
    console.error('Firebase authentication error:', error.message);
    return res.status(401).json({ error: 'Invalid or expired authentication token' });
  }
}
