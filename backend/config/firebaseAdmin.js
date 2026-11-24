import admin from 'firebase-admin';

if (!admin.apps.length) {
  const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;

  if (!serviceAccount) {
    throw new Error('FIREBASE_SERVICE_ACCOUNT_JSON is not configured');
  }

  admin.initializeApp({
    credential: admin.credential.cert(JSON.parse(serviceAccount))
  });
}

export const firebaseAdmin = admin;
export const firebaseAuth = admin.auth();
