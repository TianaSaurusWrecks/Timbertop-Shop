// firebase.js
// Firebase Admin SDK configuration

const { initializeApp, cert } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');

// Import the private service account key
const serviceAccount = require('../../serviceAccountKey.json');

// Initialise Firebase Admin
initializeApp({
    credential: cert(serviceAccount)
});

// Connect to Firestore
const db = getFirestore();

module.exports = db;