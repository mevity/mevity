
import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  "projectId": "mevity-connect",
  "appId": "1:829711794815:web:964ffcd303c7d1096e354a",
  "storageBucket": "mevity-connect.firebasestorage.app",
  "apiKey": "AIzaSyBx-eRSPyTxib4r5f_zpfB8Wy4EXgGCMpw",
  "authDomain": "mevity-connect.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "829711794815"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
