import { createCanvas } from 'canvas';
import setting from '../setting.js';

export const handle = {
    command: ['owner', 'creator'],
    help: ['owner'],
    tag: ['info'],
    run: async ({ sock, msg }) => {
        const canvas = createCanvas(800, 400);
        const ctx = canvas.getContext('2d');

        const gradient = ctx.createLinearGradient(0, 0, 800, 400);
        gradient.addColorStop(0, '#232526');
        gradient.addColorStop(1, '#414345');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 800, 400);
        
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 50px Sans';
        ctx.textAlign = 'center';
        ctx.fillText('Owner Info', 400, 80);
        
        ctx.font = '30px Sans';
        ctx.fillText(`Nama: ${setting.ownerName}`, 400, 180);
        ctx.fillText(`Bot: ${setting.botName}`, 400, 240);
        
        const buffer = canvas.toBuffer('image/png');
        await sock.sendMessage(msg.key.remoteJid, { 
            image: buffer, 
            caption: `Informasi Owner dari bot ${setting.botName}`
        }, { quoted: msg });
    }
};