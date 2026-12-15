import http from 'node:http';
import { config } from './config/env.js';
import { handleGoogleLogin } from './route/authRoutes.js';
import { listenSensorRealtime, getSensorData } from './service/firebaseService.js';

const server = http.createServer(async (req, res) => {
    // Header CORS
    res.setHeader('Access-Control-Allow-Origin', config.frontendOrigin);
    res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        return res.end();
    }

    // Routing
    if (req.method === 'POST' && req.url === '/auth/google') {
        return handleGoogleLogin(req, res);
    }

    // 404 Not Found
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Endpoint tidak ditemukan' }));
});

server.listen(config.port, () => {
    console.log(`Backend Node.js berjalan di http://localhost:${config.port}`);
});