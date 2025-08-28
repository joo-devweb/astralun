export const handle = {
    command: ['mode', 'self', 'public'],
    help: ['mode <public|self>'],
    tag: ['owner'],
    owner: true, 
    run: async ({ sock, msg, args, botState, commandName }) => {
        let newMode = args[0] || commandName;
        
        if (newMode === 'public') {
            botState.mode = 'public';
            await sock.sendMessage(msg.key.remoteJid, { text: 'Bot sekarang dalam mode *public*.' }, { quoted: msg });
        } else if (newMode === 'self') {
            botState.mode = 'self';
            await sock.sendMessage(msg.key.remoteJid, { text: 'Bot sekarang dalam mode *self*.' }, { quoted: msg });
        } else {
            await sock.sendMessage(msg.key.remoteJid, { text: `Mode saat ini: *${botState.mode}*\n\nGunakan: ${botState.prefix}mode public|self` }, { quoted: msg });
        }
    }
};