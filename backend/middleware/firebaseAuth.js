import { firebaseAuth } from '../config/firebaseAdmin.js';

// Verify Firebase identity and email verification.
export async function verifyFirebaseIdentity(req, res, next) {
  try {
    const authorization = req.headers.authorization || '';

    if (!authorization.startsWith('Bearer ')) {
      return res.status(401).json({
        error: 'Authentication required'
      });
    }

    const token = authorization.slice(7);

    const decoded = await firebaseAuth.verifyIdToken(token, true);

    if (!decoded.email_verified) {
      return res.status(403).json({
        error: 'Please verify your email address first.',
        code: 'EMAIL_NOT_VERIFIED'
      });
    }

    req.firebaseUser = decoded;
    next();
  } catch (error) {
    console.error('Firebase identity verification failed:', error.message);

    return res.status(401).json({
      error: 'Invalid or expired authentication token.'
    });
  }
}

// Require an actual completed TOTP sign-in, not merely an enrolled factor.
export function requireTotpSignIn(req, res, next) {
  if (req.firebaseUser?.firebase?.sign_in_second_factor !== 'totp') {
    return res.status(403).json({
      error: 'Complete authenticator verification to continue.',
      code: 'MFA_REQUIRED'
    });
  }

  next();
}
