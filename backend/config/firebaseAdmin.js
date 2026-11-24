import { getApps, initializeApp, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const serviceAccountPath = fileURLToPath(
  new URL('../serviceAccountKey.json', import.meta.url)
);

const serviceAccount = JSON.parse(
  readFileSync(serviceAccountPath, 'utf8')
);

const app = getApps().length
  ? getApps()[0]
  : initializeApp({
      credential: cert(serviceAccount)
    });

export const firebaseAdmin = app;
export const firebaseAuth = getAuth(app);
