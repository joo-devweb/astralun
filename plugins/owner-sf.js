import fs from 'fs/promises';
import path from 'path';

export const handle = {
    command: ['sf', 'savefitur'],
    help: ['sf <namafile.js>'],
    tag: ['owner'],
    owner: true,
    run: async ({ sock, msg, args, body, botState }) => {
        if (!args[0]) return sock.sendMessage(msg.key.remoteJid, { text: `Gunakan: ${botState.prefix}sf namafile.js (sambil reply kode)` }, { quoted: msg });
        
        const fileName = args[0].endsWith('.js') ? args[0] : `${args[0]}.js`;
        const quotedMsg = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
        const code = quotedMsg?.conversation || quotedMsg?.extendedTextMessage?.text || body.slice(body.indexOf(args[0]) + args[0].length).trim();
        
        if (!code) return sock.sendMessage(msg.key.remoteJid, { text: 'Kode tidak ditemukan.' }, { quoted: msg });

        const filePath = path.join(process.cwd(), 'plugins', fileName);
        await fs.writeFile(filePath, code);
        await sock.sendMessage(msg.key.remoteJid, { text: `Fitur "${fileName}" berhasil disimpan.` }, { quoted: msg });
    }
};