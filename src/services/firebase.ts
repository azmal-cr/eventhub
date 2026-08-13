// Firebase initialization stub
// Fill the firebaseConfig values from your Firebase console and follow README instructions.

import { initializeApp, FirebaseApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

let app: FirebaseApp | null = null;

export function initFirebase(config: any) {
  if (!app) {
    app = initializeApp(config);
  }
  return app;
}

export function getFirebaseAuth() {
  if (!app) throw new Error('Firebase not initialized. Call initFirebase(config) first.');
  return getAuth(app!);
}

export function getFirebaseFirestore() {
  if (!app) throw new Error('Firebase not initialized. Call initFirebase(config) first.');
  return getFirestore(app!);
}

export function getFirebaseStorage() {
  if (!app) throw new Error('Firebase not initialized. Call initFirebase(config) first.');
  return getStorage(app!);
}
