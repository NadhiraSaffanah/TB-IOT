import { verifyGoogleToken } from '../service/googleAuthService.js';
import { saveUserToFirebase } from '../service/firebaseService.js';

function parseJsonBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                resolve(body ? JSON.parse(body) : {});
            } catch {
                reject(new Error('Format JSON tidak valid'));
            }
        });
        req.on('error', reject);
    });
}

export async function handleGoogleLogin(req, res) {
    try {
        const { credential } = await parseJsonBody(req);

        if (!credential) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({ message: 'Token credential tidak ditemukan' }));
        }

        const userData = await verifyGoogleToken(credential);
        const savedUser = await saveUserToFirebase(userData);

        console.log('User tersimpan di Firebase:', savedUser);

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            status: 'success',
            user: savedUser,
        }));
    } catch (error) {
        console.error('Error auth/firebase:', error.message);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: error.message }));
    }
}