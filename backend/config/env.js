export const config = {
    port: process.env.PORT || 3000,
    frontendOrigin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173',
    googleClientId: process.env.GOOGLE_CLIENT_ID?.replace(/^["']|["']$/g, '').trim(),
    firebaseDbUrl: process.env.FIREBASE_DB_URL?.replace(/^["']|["']$/g, '').trim(),
};

if (!config.googleClientId || !config.firebaseDbUrl) {
    console.error('FATAL: GOOGLE_CLIENT_ID atau FIREBASE_DB_URL belum diatur di .env!');
    process.exit(1);
}