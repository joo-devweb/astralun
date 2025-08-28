import baileys from 'nathr-bailku';
import { Boom } from '@hapi/boom';
import pino from 'pino';
import chalk from 'chalk';
import readline from 'readline';
import chokidar from 'chokidar';
import path from 'path';
import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { fileURLToPath } from 'url';
import { handleMessage, initializePlugins, handlePluginUpdate, getBotState } from './lib/handler.js';
import { sleep } from './lib/myFunction.js';

const { 
    default: makeWASocket,
    DisconnectReason, 
    useMultiFileAuthState 
} = baileys;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pluginDir = path.join(__dirname, 'plugins');

const logger = pino({ level: 'silent' });
const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'dashboard')));
httpServer.listen(PORT, () => console.log(chalk.blue(`[DASHBOARD] Server http://localhost:${PORT}`)));

let dashboardSocket;
io.on('connection', (socket) => {
    console.log(chalk.green('[DASHBOARD] Client terhubung.'));
    dashboardSocket = socket;
    socket.on('disconnect', () => {
        console.log(chalk.red('[DASHBOARD] Client terputus.'));
        dashboardSocket = null;
    });
});

function updateDashboard() {
    if (dashboardSocket) {
        dashboardSocket.emit('update', {
            startTime,
            ...getBotState()
        });
    }
}

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const question = (text) => new Promise((resolve) => rl.question(text, resolve));
const startTime = new Date();

const jooArt = () => {
    console.log(chalk.magenta.bold(`
      ██╗ ██████╗  ██████╗ 
      ██║██╔═══██╗██╔═══██╗
      ██║██║   ██║██║   ██║
 ██╗  ██║██║   ██║██║   ██║
 ╚█████╔╝╚██████╔╝╚██████╔╝
  ╚════╝  ╚═════╝  ╚═════╝ 
    `));
    console.log(chalk.cyan.bold('Astralune Bot Starting...'));
};

async function connectToWhatsApp() {
    const { state, saveCreds } = await useMultiFileAuthState('Sessions');

    const sock = makeWASocket({
        logger,
        printQRInTerminal: false,
        browser: ['Ubuntu', 'Chrome', '3.0.0'],
        auth: state,
    });

    if (!sock.authState.creds.registered) {
        try {
            const phoneNumber = await question(chalk.green('Masukkan nomor WhatsApp (kode negara + nomor, cth: 62812...): '));
            console.log(chalk.yellow('Meminta kode pairing dalam 3 detik...'));
            await sleep(3000); 
            const code = await sock.requestPairingCode(phoneNumber.trim());
            console.log(chalk.yellow(`🔑 Kode Pairing Anda: ${code}`));
        } catch (e) {
            console.error(chalk.red("Gagal meminta pairing code."), e);
            process.exit(1);
        }
    }

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect } = update;
        if (connection === 'close') {
            const shouldReconnect = (lastDisconnect.error instanceof Boom) && lastDisconnect.error.output?.statusCode !== DisconnectReason.loggedOut;
            console.log(chalk.red('Koneksi terputus:'), lastDisconnect.error, chalk.yellow(', menyambung ulang...'));
            if (shouldReconnect) {
                console.log(chalk.cyan('Mencoba lagi dalam 5 detik...'));
                setTimeout(() => connectToWhatsApp(), 5000); 
            }
        } else if (connection === 'open') {
            console.log(chalk.green('✅ Berhasil terhubung ke WhatsApp!'));
            updateDashboard();
        }
    });

    sock.ev.on('creds.update', saveCreds);

    await initializePlugins(pluginDir);
    sock.ev.on('messages.upsert', (m) => handleMessage(sock, m));
    
    chokidar.watch(pluginDir, { persistent: true, ignoreInitial: true })
        .on('add', (filePath) => handlePluginUpdate(pluginDir, filePath, 'add').then(updateDashboard))
        .on('change', (filePath) => handlePluginUpdate(pluginDir, filePath, 'change').then(updateDashboard))
        .on('unlink', (filePath) => handlePluginUpdate(pluginDir, filePath, 'unlink').then(updateDashboard));
    
    setInterval(updateDashboard, 5000);
}

jooArt();
connectToWhatsApp();