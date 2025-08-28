export const handle = {
    command: ['setprefix'],
    help: ['setprefix <prefix>'],
    tag: ['owner'],
    owner: true,
    run: async ({ sock, msg, args, botState }) => {
        if (!args[0]) return sock.sendMessage(msg.key.remoteJid, { text: `Prefix saat ini: ${botState.prefix}\nGunakan: ${botState.prefix}setprefix [prefix_baru]` }, { quoted: msg });

        botState.prefix = args[0];
        await sock.sendMessage(msg.key.remoteJid, { text: `Prefix berhasil diubah menjadi: ${botState.prefix}` }, { quoted: msg });
    }
};