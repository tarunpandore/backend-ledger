require('dotenv').config();

const mongoose = require('mongoose');
const app = require('./src/app');
const connectToDB = require('./src/config/db');

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const MODE = process.env.MODE || 'DEVELOPMENT';

let server;

async function shutdown(signal) {
    console.log(`${signal} received: closing HTTP server...`);
    if (server) {
        await new Promise((resolve) => server.close(resolve));
    }
    await mongoose.connection.close();
    console.log('Shutdown complete.');
    process.exit(0);
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

connectToDB().then(() => {
    server = app.listen(PORT, HOST, () => {
        console.log(`PORT: ${PORT}`);
        console.log(`MODE: ${MODE} - Server listening on ${HOST}:${PORT}`);
    });
});
