import { createRequire } from 'node:module';
import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getDatabase } from 'firebase-admin/database';
import { config } from '../config/env.js';

const require = createRequire(import.meta.url);
// Sesuaikan dengan nama lengkap file JSON kunci Firebase Anda
const serviceAccount = require('../tugasbesar-iot-firebase-adminsdk-fbsvc-82dd4cfaf7.json');

if (getApps().length === 0) {
    initializeApp({
        credential: cert(serviceAccount),
        databaseURL: config.firebaseDbUrl,
    });
}

const db = getDatabase();
const sensorRef = db.ref('sensor');

export function listenSensorRealtime() {
    sensorRef.on(
        'value',
        (snapshot) => {
            console.log('Update data real-time:', snapshot.val());
        },
        (errorObject) => {
            console.error('Gagal membaca data:', errorObject.name);
        }
    );
}

export async function getSensorData() {
    const snapshot = await sensorRef.once('value');
    return snapshot.val();
}

export async function saveUserToFirebase(userData) {
    const userRef = db.ref(`users/${userData.googleId}`);
    const payload = {
        googleId: userData.googleId,
        email: userData.email,
        name: userData.name,
        picture: userData.picture,
        lastLogin: new Date().toISOString(),
    };

    await userRef.update(payload);
    return payload;
}