import fs from 'fs';
import path from 'path';
import chalk from 'chalk';
import { analyzeMessage } from 'safety-safe';
import setting from '../setting.js';
import { logMessage } from './logger.js';
import { waitingReact, successReact, errorReact, getMessageText } from './myFunction.js';

let botState = {
    mode: 'public',
    prefix: '.',
    totalFitur: 0
};

export const commands = new Map();

async function loadPlugin(filePath) {
    try {
        const module = await import(`file://${filePath}?v=${Date.now()}`);
        if (module.handle && Array.isArray(module.handle.command) && typeof module.handle.run === 'function') {
            const plugin = module.handle;
            plugin.filePath = filePath;
            plugin.command.forEach(cmd => {
                commands.set(cmd, plugin);
            });
            console.log(chalk.cyan(`[PLUGIN] Loaded: ${path.basename(filePath)} (${plugin.command.join(', ')})`));
        }
    } catch (e) {
        console.error(chalk.red(`[PLUGIN] Error loading ${filePath}:`), e);
    }
}

export async function initializePlugins(pluginDir) {
    commands.clear();
    const files = fs.readdirSync(pluginDir).filter(file => file.endsWith('.js'));
    for (const file of files) {
        const filePath = path.join(pluginDir, file);
        await loadPlugin(filePath);
    }
    const uniquePlugins = [...new Set(commands.values())];
    botState.totalFitur = uniquePlugins.length;
    console.log(chalk.green(`[SYSTEM] Successfully loaded ${botState.totalFitur} unique plugins.`));
}

export async function handlePluginUpdate(pluginDir, filePath, action) {
    const fullPath = path.resolve(filePath);
    if (!fullPath.endsWith('.js')) return;

    if (action === 'unlink') {
        const commandsToDelete = [];
        for (const [cmd, plugin] of commands.entries()) {
            if (plugin.filePath === fullPath) {
                commandsToDelete.push(cmd);
            }
        }
        commandsToDelete.forEach(cmd => commands.delete(cmd));
        console.log(chalk.red(`[SYSTEM] Plugin removed: ${path.basename(fullPath)}`));
    } else {
        console.log(chalk.yellow(`[SYSTEM] Plugin ${action === 'add' ? 'added' : 'changed'}: ${path.basename(fullPath)}. Reloading...`));
        await loadPlugin(fullPath);
    }

    const uniquePlugins = [...new Set(commands.values())];
    botState.totalFitur = uniquePlugins.length;
}

export function getBotState() {
    return botState;
}

export async function handleMessage(sock, m) {
    if (!m.messages || m.messages.length === 0) return;
    const msg = m.messages[0];
    if (!msg.message || msg.key.fromMe) return;

    // 1. Keamanan dengan safety-safe
    const { isMalicious, reason } = analyzeMessage(msg.message);
    if (isMalicious) {
        console.log(chalk.redBright(`[!] Ancaman dari ${msg.pushName} (${msg.key.remoteJid}). Alasan: ${reason}`));
        try {
            await sock.sendMessage(msg.key.remoteJid, { delete: msg.key });
            await sock.updateBlockStatus(msg.key.remoteJid, "block");
            if (setting.ownerNumbers.length > 0) {
                const ownerJid = `${setting.ownerNumbers[0]}@s.whatsapp.net`;
                await sock.sendMessage(ownerJid, { text: `🔒 User *${msg.pushName}* diblokir.\nAlasan: *${reason}*.` });
            }
        } catch (err) { console.error(chalk.red('[!] Gagal melakukan aksi blokir:'), err); }
        return;
    }

    const body = getMessageText(msg);

    if (!body || !body.startsWith(botState.prefix)) {
        return;
    }

    const args = body.slice(botState.prefix.length).trim().split(/ +/);
    const commandName = args.shift().toLowerCase();
    const command = commands.get(commandName);

    if (!command) return;

    const senderNumber = msg.key.remoteJid.split('@')[0];
    const isOwner = setting.ownerNumbers.includes(senderNumber);

    // 2. Cek Mode Self
    if (botState.mode === 'self' && !isOwner) return;

    // 3. Cek Perintah Khusus Owner
    if (command.owner && !isOwner) {
        return sock.sendMessage(msg.key.remoteJid, { text: 'Perintah ini hanya untuk Owner Bot.' }, { quoted: msg });
    }
    
    const isGroup = msg.key.remoteJid.endsWith('@g.us');
    logMessage(commandName, msg.pushName || senderNumber, isGroup ? 'Grup' : 'Pribadi');

    try {
        await waitingReact(sock, msg.key.remoteJid, msg.key);
        await command.run({ sock, msg, body, args, commandName, botState, isOwner, isGroup });
        await successReact(sock, msg.key.remoteJid, msg.key);
    } catch (error) {
        console.error(chalk.red(`Error executing ${commandName}:`), error);
        await errorReact(sock, msg.key.remoteJid, msg.key);
        await sock.sendMessage(msg.key.remoteJid, { text: `Terjadi error:\n\`\`\`${error.message}\`\`\`` }, { quoted: msg });
    }
}