import fs from 'fs';
import path from 'path';
import setting from '../setting.js';
import { commands } from '../lib/handler.js';

export const handle = {
    command: ['menu', 'help', '?'],
    help: ['menu'],
    tag: ['info'],
    run: async ({ sock, msg, botState }) => {
        const uniquePlugins = [...new Set(commands.values())];
        const categorized = {};

        for (const plugin of uniquePlugins) {
            const tag = plugin.tag && plugin.tag.length > 0 ? plugin.tag[0] : 'uncategorized';
            if (!categorized[tag]) {
                categorized[tag] = [];
            }
            categorized[tag].push(plugin.help[0] || plugin.command[0]);
        }

        let menuText = `*Halo, ${msg.pushName}!* ✨\nIni adalah menu dari *${setting.botName}*.\n\n`;
        menuText += `*Prefix:* \`${botState.prefix}\`\n`;
        menuText += `*Mode:* \`${botState.mode}\`\n\n`;

        for (const category in categorized) {
            menuText += `┌─「 *${category.toUpperCase()}* 」\n`;
            categorized[category].forEach(cmd => {
                menuText += `│ • ${botState.prefix}${cmd}\n`;
            });
            menuText += `└────\n\n`;
        }

        menuText += `_Dibuat oleh ${setting.ownerName}_`;
        
        const thumbnailPath = path.join(process.cwd(), 'assets', 'thumbnail.png');
        if (fs.existsSync(thumbnailPath)) {
            const buffer = fs.readFileSync(thumbnailPath);
            await sock.sendMessage(msg.key.remoteJid, {
                image: buffer,
                caption: menuText
            }, { quoted: msg });
        } else {
            await sock.sendMessage(msg.key.remoteJid, { text: menuText }, { quoted: msg });
        }
    }
};