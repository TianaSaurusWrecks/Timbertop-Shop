// firebase.js
// Firebase Admin SDK configuration

const { initializeApp, cert } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');

// use Vercel env otherwise local
const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT
    ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)
    : require('../../serviceAccountKey.json');


// Initialise Firebase Admin
initializeApp({
    credential: cert(serviceAccount)
});

// Connect to Firestore
const db = getFirestore();

module.exports = db;