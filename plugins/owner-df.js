import fs from 'fs/promises';
import path from 'path';

export const handle = {
    command: ['df', 'deletefitur'],
    help: ['df <namafile.js>'],
    tag: ['owner'],
    owner: true,
    run: async ({ sock, msg, args, botState }) => {
        if (!args[0]) return sock.sendMessage(msg.key.remoteJid, { text: `Gunakan: ${botState.prefix}df namafile.js` }, { quoted: msg });

        const fileName = args[0].endsWith('.js') ? args[0] : `${args[0]}.js`;
        const filePath = path.join(process.cwd(), 'plugins', fileName);
        try {
            await fs.unlink(filePath);
            await sock.sendMessage(msg.key.remoteJid, { text: `Fitur "${fileName}" berhasil dihapus.` }, { quoted: msg });
        } catch (e) {
            await sock.sendMessage(msg.key.remoteJid, { text: `Fitur "${fileName}" tidak ditemukan.` }, { quoted: msg });
        }
    }
};